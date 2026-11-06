'use client'

import Link from "next/link";
import "@/app/globals.css";
import { Logo } from "../ui/Logo";
import React from "react";
import ThemeToggle from "@/components/ui/ToggleThemeSvgs";
import {Header} from "@/components/layout/Header";

export const AppShell: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {


  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/*Platform Header*/}
      <Header/>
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
