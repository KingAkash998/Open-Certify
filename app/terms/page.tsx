import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms",
  description: "The rules for using Open Certify.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      updated="November 22, 2026"
      intro="By using Open Certify you agree to these terms. They are short on purpose."
    >
      <LegalSection title="Using the site">
        <p>
          Open Certify is free to use for learning. Please do not misuse the site, try to break it, or use it to harm
          other people.
        </p>
      </LegalSection>

      <LegalSection title="Lessons and content">
        <p>
          We work to keep lessons accurate and up to date, but they are provided as they are, without any guarantee that
          they are complete or free of mistakes. If you find an error, please tell us through the{" "}
          <Link href="/contact" className="text-primary underline underline-offset-4">contact page</Link>.
        </p>
      </LegalSection>

      <LegalSection title="Certificates">
        <p>
          A certificate shows that you finished the lessons of a course on Open Certify. It is not a degree, and it is
          not an official qualification from a university or an exam board.
        </p>
      </LegalSection>

      <LegalSection title="Your progress">
        <p>
          Progress is saved in your browser. We cannot recover it if your browser data is cleared or you switch devices.
        </p>
      </LegalSection>

      <LegalSection title="Liability">
        <p>
          You use the site at your own risk. To the extent the law allows, Open Certify is not responsible for losses
          that come from using the site or relying on its lessons.
        </p>
      </LegalSection>

      <LegalSection title="Privacy and changes">
        <p>
          How we handle information is described on the{" "}
          <Link href="/privacy" className="text-primary underline underline-offset-4">privacy page</Link>. We may update
          these terms, and the date at the top shows when.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
