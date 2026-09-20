"use client";


export default function SettingsPage() {
  const setTheme = (theme: string) => {
    document.documentElement.setAttribute("data-theme", theme);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Platform Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Customize appearance and learning preferences.
        </p>
      </div>

      <div className="p-6 rounded-lg border border-border bg-surface space-y-4">
        <h2 className="text-lg font-semibold">Appearance Theme</h2>
        <p className="text-xs text-muted-foreground">
          Select a high-contrast or low-fatigue theme for long study sessions.
        </p>

        <div className="grid grid-cols-3 gap-3 pt-2">
          <button
            onClick={() => setTheme("light")}
            className="p-3 rounded border border-border text-center text-xs font-medium hover:border-primary">
            Light
          </button>
          <button
            onClick={() => setTheme("dark")}
            className="p-3 rounded border border-border text-center text-xs font-medium hover:border-primary">
            Dark
          </button>
          <button
            onClick={() => setTheme("midnight")}
            className="p-3 rounded border border-border text-center text-xs font-medium hover:border-primary">
            Midnight
          </button>
        </div>
      </div>
    </div>
  );
}
