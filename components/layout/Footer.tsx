import Link from "next/link";
import { Logo } from "@/components/svg/Logo";

const COLUMNS = [
  {
    title: "Learn",
    links: [
      { href: "/certifications", label: "Certifications" },
      { href: "/dashboard", label: "Dashboard" },
      { href: "/search", label: "Search" },
    ],
  },
  {
    title: "Open Certify",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="glass-footer mt-16">
      <div className="max-w-6xl mx-auto px-6 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3 lg:col-span-1">
          <Logo />
          <p className="text-sm text-muted-foreground max-w-xs">
            Free, structured tech certifications. Learn, practice, and earn a certificate for what you finish.
          </p>
        </div>

        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-sm font-semibold text-foreground mb-3">{column.title}</h2>
            <ul className="space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-border">
        <p className="max-w-6xl mx-auto px-6 py-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Open Certify. Open source and free to use.
        </p>
      </div>
    </footer>
  );
}
