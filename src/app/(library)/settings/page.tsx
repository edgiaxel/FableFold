import type { Metadata } from "next";
import { SettingsPanel } from "@/components/settings/settings-panel";
import { requireAuthenticatedUser } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const { user } = await requireAuthenticatedUser("/settings");

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
          Reading Settings
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Customize typography, theme, and account session preferences.
        </p>
      </header>

      <SettingsPanel userEmail={user.email ?? ""} />
    </div>
  );
}
