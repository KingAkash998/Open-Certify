
import Link from "next/link";
import { Logo } from "../ui/Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-8 px-6 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <div className="flex items-center space-x-3">
          <Logo />
          <span>•</span>
          <p>Designed for deep engineering focus.</p>
        </div>

        <nav className="flex items-center space-x-6">
          <Link href="/" className="hover:text-foreground transition-colors">
            Certifications
          </Link>
          <Link
            href="/docs"
            className="hover:text-foreground transition-colors">
            Documentation
          </Link>
          <Link
            href="/privacy"
            className="hover:text-foreground transition-colors">
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
