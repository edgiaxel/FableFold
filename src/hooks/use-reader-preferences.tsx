"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  arePreferencesEqual,
  DEFAULT_READER_PREFERENCES,
  parseReaderPreferences,
  PREFERENCES_STORAGE_KEY,
  type ReaderPreferences,
} from "@/lib/reader/preferences";

export type PreferenceSaveState = "idle" | "saving" | "saved" | "error";

interface ReaderPreferencesContextValue {
  preferences: ReaderPreferences;
  saveState: PreferenceSaveState;
  saveError: string | null;
  updatePreferences: (patch: Partial<ReaderPreferences>) => void;
  resetPreferences: () => void;
}

const ReaderPreferencesContext = createContext<ReaderPreferencesContextValue | null>(null);

interface ProviderProps {
  initialPreferences: ReaderPreferences;
  children: React.ReactNode;
}

export function ReaderPreferencesProvider({ initialPreferences, children }: ProviderProps) {
  const [preferences, setPreferences] = useState<ReaderPreferences>(() =>
    parseReaderPreferences(initialPreferences),
  );
  const [saveState, setSaveState] = useState<PreferenceSaveState>("idle");
  const [saveError, setSaveError] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const savedResetRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastCommittedRef = useRef<ReaderPreferences>(parseReaderPreferences(initialPreferences));
  const latestPreferencesRef = useRef<ReaderPreferences>(
    parseReaderPreferences(initialPreferences),
  );

  const applyToDocument = useCallback((prefs: ReaderPreferences) => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = prefs.theme;
    }
    try {
      localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore private-browsing storage write restrictions.
    }
  }, []);

  useEffect(() => {
    latestPreferencesRef.current = preferences;
    applyToDocument(preferences);
  }, [preferences, applyToDocument]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      if (savedResetRef.current) {
        clearTimeout(savedResetRef.current);
      }
      if (!arePreferencesEqual(lastCommittedRef.current, latestPreferencesRef.current)) {
        void fetch("/api/preferences", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify(latestPreferencesRef.current),
        }).catch(() => {});
      }
    };
  }, []);

  const persistToServer = useCallback(async (next: ReaderPreferences) => {
    if (arePreferencesEqual(lastCommittedRef.current, next)) {
      return;
    }
    setSaveState("saving");
    setSaveError(null);

    try {
      const response = await fetch("/api/preferences", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error ?? "Could not save reading preferences.");
      }

      lastCommittedRef.current = next;
      setSaveState("saved");
      if (savedResetRef.current) {
        clearTimeout(savedResetRef.current);
      }
      savedResetRef.current = setTimeout(() => setSaveState("idle"), 2000);
    } catch (err) {
      setSaveState("error");
      setSaveError(
        err instanceof Error ? err.message : "Could not save reading preferences.",
      );
    }
  }, []);

  const scheduleSave = useCallback(
    (next: ReaderPreferences) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        void persistToServer(next);
      }, 400);
    },
    [persistToServer],
  );

  const updatePreferences = useCallback(
    (patch: Partial<ReaderPreferences>) => {
      setPreferences((prev) => {
        const next = parseReaderPreferences({ ...prev, ...patch });
        applyToDocument(next);
        scheduleSave(next);
        return next;
      });
    },
    [applyToDocument, scheduleSave],
  );

  const resetPreferences = useCallback(() => {
    const defaults = { ...DEFAULT_READER_PREFERENCES };
    setPreferences(defaults);
    applyToDocument(defaults);
    scheduleSave(defaults);
  }, [applyToDocument, scheduleSave]);

  const value = useMemo(
    () => ({
      preferences,
      saveState,
      saveError,
      updatePreferences,
      resetPreferences,
    }),
    [preferences, saveState, saveError, updatePreferences, resetPreferences],
  );

  return (
    <ReaderPreferencesContext.Provider value={value}>
      {children}
    </ReaderPreferencesContext.Provider>
  );
}

export function useReaderPreferences() {
  const ctx = useContext(ReaderPreferencesContext);
  if (!ctx) {
    throw new Error("useReaderPreferences must be used within ReaderPreferencesProvider.");
  }
  return ctx;
}
