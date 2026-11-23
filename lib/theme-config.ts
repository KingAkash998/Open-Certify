export type Theme = "light" | "dark" | "midnight";

// Same key the theme button has always used, so saved choices keep working.
export const THEME_STORAGE_KEY = "theme";
export const DEFAULT_THEME: Theme = "light";

export const THEMES: { id: Theme; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "midnight", label: "Midnight" },
];
