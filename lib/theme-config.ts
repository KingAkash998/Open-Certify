export type Theme = "light" | "dark" | "midnight";

export const THEME_STORAGE_KEY = "open_certify_theme";
export const DEFAULT_THEME: Theme = "dark";

export const THEMES: { id: Theme; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "midnight", label: "Midnight" },
];
