"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SignOutIcon } from "@/components/icons";
import { PreferencesControls } from "@/components/settings/preferences-controls";
import { Button } from "@/components/ui/button";
import { useReaderPreferences } from "@/hooks/use-reader-preferences";
import { preferencesToCssVars } from "@/lib/reader/preferences";
import { createClient } from "@/lib/supabase/client";

interface SettingsPanelProps {
  userEmail: string;
}

export function SettingsPanel({ userEmail }: SettingsPanelProps) {
  const router = useRouter();
  const { preferences } = useReaderPreferences();
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);

  async function handleSignOut() {
    setSigningOut(true);
    setSignOutError(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();
      if (error) {
        throw error;
      }
      router.push("/login");
      router.refresh();
    } catch (err) {
      setSignOutError(err instanceof Error ? err.message : "Could not sign out.");
      setSigningOut(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <section
        aria-labelledby="reading-prefs-heading"
        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6"
      >
        <h2
          id="reading-prefs-heading"
          className="font-serif text-xl font-semibold text-[var(--text-primary)]"
        >
          Appearance &amp; Typography
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Changes apply across the reader and sync to your account.
        </p>
        <div className="mt-6">
          <PreferencesControls />
        </div>
      </section>

      <div className="space-y-6">
        <section
          aria-labelledby="sample-preview-heading"
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6"
        >
          <h2
            id="sample-preview-heading"
            className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
          >
            Live Reading Preview
          </h2>
          <div
            className="reader-prose mt-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 sm:p-5"
            style={preferencesToCssVars(preferences)}
          >
            <h3 className="reader-scene-heading !mt-0">08:45 PM · Observatory</h3>
            <p className="reader-block">
              Rain traced thin lines down the brass telescope housing while the valley lights flickered below.
            </p>
            <p className="reader-block reader-action">
              Mira adjusted the focus ring and glanced back toward the doorway.
            </p>
            <p className="reader-block reader-dialogue !mb-0">
              <span className="reader-speaker">Jonah:</span>
              &ldquo;Keep the lantern shaded until the fog clears.&rdquo;
            </p>
          </div>
        </section>

        <section
          aria-labelledby="account-heading"
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 sm:p-6"
        >
          <h2
            id="account-heading"
            className="font-serif text-xl font-semibold text-[var(--text-primary)]"
          >
            Account
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Signed in as{" "}
            <span className="font-medium text-[var(--text-primary)]">
              {userEmail || "Authenticated reader"}
            </span>
          </p>

          {signOutError ? (
            <p role="alert" className="mt-3 text-sm text-[var(--status-error)]">
              {signOutError}
            </p>
          ) : null}

          <div className="mt-5">
            <Button
              variant="secondary"
              onClick={handleSignOut}
              disabled={signingOut}
            >
              <SignOutIcon className="h-4 w-4" />
              <span>{signingOut ? "Signing out..." : "Sign out"}</span>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
