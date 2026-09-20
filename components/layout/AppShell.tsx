'use client'

import Link from "next/link";
import "@/app/globals.css";
import { Logo } from "../ui/Logo";
import { useTheme } from "@/hooks/useTheme";

export const AppShell: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const {theme, changeTheme} = useTheme()

  const toggleTheme = (next: "light" | "dark" | "midnight") => {
    changeTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Platform Header*/}
      <header className="h-14 border-b border-border bg-surface px-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-6">
          <Link
            href="/"
            className="font-bold text-base tracking-tight hover:opacity-80">
            <Logo />
          </Link>
          <nav className="hidden md:flex space-x-4 text-sm font-medium">
            <Link
              href="/certifications"
              className="text-muted-foreground hover:text-foreground">
              Certifications
            </Link>
            <Link
              href="/dashboard"
              className="text-muted-foreground hover:text-foreground">
              Dashboard
            </Link>
          </nav>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <button
            onClick={() => toggleTheme("light")}
            className={`px-2 py-1 rounded ${theme === "light" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
            Light
          </button>
          <button
            onClick={() => toggleTheme("dark")}
            className={`px-2 py-1 rounded ${theme === "dark" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
            Dark
          </button>
          <button
            onClick={() => toggleTheme("midnight")}
            className={`px-2 py-1 rounded ${theme === "midnight" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
            Midnight
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 ">{children}</main>

      {/* Global Footer */}
      <footer className="border-t border-border bg-surface py-8 px-6 text-xs text-muted-foreground">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>
            © 2026 OpenCertify Platform. Designed for deep engineering focus.
          </p>
          <div className="flex space-x-4">
            <Link href="/certifications" className="hover:underline">
              All Certifications
            </Link>
            <Link href="#" className="hover:underline">
              Documentation
            </Link>
            <Link href="#" className="hover:underline">
              Accessibility
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
