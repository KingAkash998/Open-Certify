import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Open Certify stores, and where it is stored.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      updated="November 22, 2026"
      intro="Open Certify is built to need as little personal information as possible. This page explains what is stored and where."
    >
      <LegalSection title="What stays in your browser">
        <p>
          Your lesson progress, your theme choice, and the name you type on a certificate are saved in your own browser
          (local storage). They are not sent to our servers. Clearing your browser data removes them, and another
          device or browser starts empty.
        </p>
        <p>The code you write in the lab editor runs in your browser. It is not uploaded.</p>
      </LegalSection>

      <LegalSection title="What you send us">
        <p>
          If you use the <Link href="/contact" className="text-primary underline underline-offset-4">contact form</Link>,
          we receive the name, email address, subject, and message you enter. We use them only to reply to you.
        </p>
      </LegalSection>

      <LegalSection title="Other services the site uses">
        <p>
          The code editor and the in-browser Python runner load files from a public content delivery network
          (jsDelivr). That request can reveal your IP address to the network, as with any file you load from the web.
        </p>
        <p>
          Lesson videos come from YouTube. A video loads only after you press play, and then YouTube’s own privacy
          policy applies to that video.
        </p>
        <p>
          Like any website, our hosting provider may keep standard server logs, such as IP address and requested page.
        </p>
      </LegalSection>

      <LegalSection title="What we do not do">
        <p>The site’s code contains no advertising and no analytics scripts, and we do not sell personal information.</p>
      </LegalSection>

      <LegalSection title="Your choices">
        <p>
          You can delete everything saved in your browser at any time from your browser settings, or use “Reset saved
          progress” on the <Link href="/dashboard" className="text-primary underline underline-offset-4">dashboard</Link>.
          To ask us to delete a message you sent, use the contact page.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>If this page changes, the date at the top changes too.</p>
      </LegalSection>
    </LegalPage>
  );
}
