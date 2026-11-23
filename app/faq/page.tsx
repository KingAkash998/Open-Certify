import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about Open Certify.",
};

const QUESTIONS = [
  {
    question: "Is Open Certify free?",
    answer: "Yes. You can read the lessons, practice in the labs, and earn a certificate without paying.",
  },
  {
    question: "Do I need an account?",
    answer:
      "No. Accounts are not available yet. Your progress is saved in this browser, so you can start right away.",
  },
  {
    question: "Where is my progress saved?",
    answer:
      "In your browser, on this device. A different device or browser starts empty, and clearing your browser data removes it.",
  },
  {
    question: "How do I get a certificate?",
    answer:
      "Finish every lesson in a course. The certificate page then unlocks: add your name, and print it or save it as a PDF.",
  },
  {
    question: "Is the certificate an official qualification?",
    answer:
      "No. It shows that you completed the Open Certify lessons. Online verification of certificates is not available yet.",
  },
  {
    question: "What can I run in the lab editor?",
    answer:
      "Python and JavaScript run directly in your browser. Other languages cannot be run in the browser yet, but you can still write and read code for them.",
  },
  {
    question: "Which courses are available?",
    answer: "The Python certification is open now. AI Engineering, C++ Systems, and Backend Architecture are coming soon.",
  },
  {
    question: "I found a mistake in a lesson. What should I do?",
    answer: "Please tell us on the contact page and name the lesson. It helps a lot.",
  },
];

export default function FaqPage() {
  return (
    <PageContainer maxWidth="md" className="py-10 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Frequently asked questions</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Can’t find your answer? <Link href="/contact" className="text-primary underline underline-offset-4">Contact us</Link>.
        </p>
      </div>

      <div className="space-y-3">
        {QUESTIONS.map((item) => (
          <details key={item.question} className="glass group rounded-lg px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
              {item.question}
              <span className="text-muted-foreground transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </PageContainer>
  );
}
