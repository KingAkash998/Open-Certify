"use client";

import { useEffect, useState } from "react";
import { THEME_STORAGE_KEY } from "@/lib/theme-config";

export type SiteTheme = "light" | "dark" | "midnight";

/* Reads the same value your ThemeToggle sets: <html data-theme="...">.
   If nothing is set yet, it uses the theme saved by the toggle, and finally
   "light" (your site's default). */
function readTheme(): SiteTheme {
    let value = document.documentElement.getAttribute("data-theme");
    if (!value) {
        try {
            value = localStorage.getItem(THEME_STORAGE_KEY);
        } catch {
            /* storage can be blocked */
        }
    }
    return value === "light" || value === "dark" || value === "midnight" ? value : "light";
}

/* Returns the current site theme and updates when the visitor changes it. */
export function useSiteTheme(): SiteTheme {
    const [theme, setTheme] = useState<SiteTheme>("light");

    useEffect(() => {
        setTheme(readTheme());
        const observer = new MutationObserver(() => setTheme(readTheme()));
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["data-theme"],
        });
        return () => observer.disconnect();
    }, []);

    return theme;
}