import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageContainer maxWidth="md" className="py-20">
      <div className="glass-strong rounded-lg p-8 sm:p-12 space-y-5 text-center">
        <p className="text-sm font-medium text-muted-foreground">Error 404</p>
        <h1 className="text-3xl font-bold tracking-tight">This page does not exist</h1>
        <p className="text-muted-foreground">
          The link may be old, or the address may have a typo. Pick up from one of these instead.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/certifications" className={buttonClasses({ variant: "primary" })}>
            Browse certifications
          </Link>
          <Link href="/search" className={buttonClasses({ variant: "secondary" })}>
            Search
          </Link>
          <Link href="/" className={buttonClasses({ variant: "ghost" })}>
            Home
          </Link>
        </div>
      </div>
    </PageContainer>
  );
}
