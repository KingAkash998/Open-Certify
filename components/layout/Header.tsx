"use client"; // NEW: needed because we now use useState and useEffect

import React, { useEffect, useState } from "react"; // CHANGED: added hooks
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ToggleThemeSvgs";

export const Header: React.FC = () => {
    // NEW: becomes true after the page is scrolled down 3rem
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        // 3rem in pixels (reads the real root font size, so it stays accurate)
        const threshold =
            3 * parseFloat(getComputedStyle(document.documentElement).fontSize);

        const onScroll = () => setScrolled(window.scrollY > threshold);

        onScroll(); // run once, in case the page loads already scrolled
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={`h-14 border-b border-border px-6 flex items-center justify-between sticky top-0 z-100 transition-colors duration-200 ${
                scrolled ? "bg-surface shadow-md" : "bg-transparent"
            }`}
        >
            <div className="flex items-center space-x-6">
                <Link
                    href="/"
                    className="font-bold text-base tracking-tight hover:opacity-80"
                >
                    <Logo />
                </Link>
                <nav className="hidden md:flex space-x-4 text-sm font-medium">
                    <Link
                        href="/certifications"
                        className="text-muted-foreground hover:text-foreground"
                    >
                        Certifications
                    </Link>
                    <Link
                        href="/dashboard"
                        className="text-muted-foreground hover:text-foreground"
                    >
                        Dashboard
                    </Link>
                    <Link
                        href="/about"
                        className="text-muted-foreground hover:text-foreground"
                    >
                        About
                    </Link>
                    <Link
                        href="/contact"
                        className="text-muted-foreground hover:text-foreground"
                    >
                        Contact
                    </Link>
                </nav>
            </div>

            <div className="flex items-center">
                <ThemeToggle />
            </div>
        </header>
    );
};