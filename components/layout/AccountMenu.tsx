"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { signOut, useCurrentUser } from "@/features/auth/client";

const ROLE_LABEL = { owner: "Owner", admin: "Admin", student: "Student" } as const;

// The button on the right of the header: a Sign in link, or the signed-in person's menu.
export function AccountMenu() {
  const { user, loading } = useCurrentUser();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onClick = (event: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (loading) return <span className="ml-1 hidden h-8 w-20 sm:block" aria-hidden="true" />;

  if (!user) {
    return (
      <Link
        href="/login"
        className={buttonClasses({ variant: "outline", size: "sm", className: "ml-1 hidden sm:inline-flex" })}
      >
        Sign in
      </Link>
    );
  }

  const canManage = user.role === "owner" || user.role === "admin";

  return (
    <div ref={boxRef} className="relative ml-1 hidden sm:block">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Account menu"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
      >
        {user.name.trim().charAt(0).toUpperCase()}
      </button>

      {open && (
        <div role="menu" className="glass-strong absolute right-0 top-full mt-2 w-60 rounded-lg p-2">
          <div className="border-b border-border px-3 pb-2 pt-1">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            <p className="mt-1 text-xs font-medium text-primary">{ROLE_LABEL[user.role]}</p>
          </div>

          <Link
            href="/profile"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="mt-1 block rounded-md px-3 py-2 text-sm hover:bg-surface-muted"
          >
            Profile
          </Link>
          <Link
            href="/dashboard"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="block rounded-md px-3 py-2 text-sm hover:bg-surface-muted"
          >
            Dashboard
          </Link>
          {canManage && (
            <Link
              href="/admin"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2 text-sm hover:bg-surface-muted"
            >
              {user.role === "owner" ? "Owner panel" : "Admin panel"}
            </Link>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={signOut}
            className="block w-full rounded-md px-3 py-2 text-left text-sm text-danger hover:bg-surface-muted"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}

// The same links for the phone menu
export function MobileAccountLinks({ onNavigate }: { onNavigate: () => void }) {
  const { user, loading } = useCurrentUser();
  const itemClass = "rounded-md px-3 py-2.5 text-sm font-medium hover:bg-surface-muted";

  if (loading) return null;

  if (!user) {
    return (
      <Link href="/login" onClick={onNavigate} className={`${itemClass} text-primary`}>
        Sign in
      </Link>
    );
  }

  return (
    <>
      <Link href="/profile" onClick={onNavigate} className={itemClass}>
        Profile ({user.name})
      </Link>
      {(user.role === "owner" || user.role === "admin") && (
        <Link href="/admin" onClick={onNavigate} className={itemClass}>
          {user.role === "owner" ? "Owner panel" : "Admin panel"}
        </Link>
      )}
      <button type="button" onClick={signOut} className={`${itemClass} text-left text-danger`}>
        Sign out
      </button>
    </>
  );
}
