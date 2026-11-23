"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/svg/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { buttonClasses } from "@/components/ui/Button";

const NAV_LINKS = [
  { href: "/certifications", label: "Certifications" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname() ?? "";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // The bar turns into glass once the page is scrolled down 3rem
  useEffect(() => {
    const threshold = 3 * parseFloat(getComputedStyle(document.documentElement).fontSize);
    const onScroll = () => setScrolled(window.scrollY > threshold);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = (href: string) =>
    `text-sm font-medium transition-colors ${
      isActive(href) ? "text-foreground" : "text-muted-foreground hover:text-foreground"
    }`;

  return (
    <header
      className={`sticky top-0 z-100 transition-colors duration-200 ${
        scrolled || menuOpen ? "glass-bar" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="h-14 px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-bold text-base tracking-tight hover:opacity-80" aria-label="Open Certify home">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-5" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={linkClass(link.href)}
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            aria-label="Search lessons and certifications"
            className={`${buttonClasses({variant: "ghost"})}flex gap-1 items-center justify-between `}
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <p className="text-sm hidden md:flex">Search</p>
          </Link>
          <ThemeToggle />
          <Link
            href="/login"
            className={buttonClasses({ variant: "outline", size: "sm", className: "hidden sm:inline-flex ml-1" })}
          >
            Sign in
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={buttonClasses({ variant: "ghost", size: "icon", className: "md:hidden" })}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="md:hidden glass-bar px-4 pb-4 pt-2 flex flex-col gap-1" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`rounded-md px-3 py-2.5 ${linkClass(link.href)} hover:bg-surface-muted`}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="rounded-md px-3 py-2.5 text-sm font-medium text-primary hover:bg-surface-muted"
          >
            Sign in
          </Link>
        </nav>
      )}
    </header>
  );
}
