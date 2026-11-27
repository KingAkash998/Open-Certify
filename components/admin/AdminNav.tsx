"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminNav({ role }: { role: "owner" | "admin" }) {
  const pathname = usePathname() ?? "";

  const links = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/content", label: "Content" },
    { href: "/admin/proposals", label: role === "owner" ? "Proposals" : "My proposals" },
    ...(role === "owner" ? [{ href: "/admin/users", label: "Users" }] : []),
  ];

  return (
    <nav aria-label="Admin" className="glass flex flex-wrap gap-1 rounded-lg p-1">
      {links.map((link) => {
        const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              active ? "bg-primary/15 text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
