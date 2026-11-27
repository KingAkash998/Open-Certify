import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/lib/theme-config";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Open Certify",
    template: "%s | Open Certify",
  },
  description:
      "Earn free, verifiable tech certifications in Python, AI, React & more. Build your skills, take tests and get certified instantly - 100% open source.",
};

// Runs before the page paints, so the saved theme shows from the first frame
// and the page never flashes the wrong colors.
const themeScript = `(function () {
  var theme = "${DEFAULT_THEME}";
  try {
    var saved = localStorage.getItem("${THEME_STORAGE_KEY}");
    if (saved === "light" || saved === "dark" || saved === "midnight") theme = saved;
  } catch (error) {}
  document.documentElement.setAttribute("data-theme", theme);
})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
      <html lang="en" data-theme={DEFAULT_THEME} suppressHydrationWarning className="h-full antialiased">
      <head>
        <Script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <title> Open Certify</title>
      </head>
      <body className="min-h-full flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      </body>
      </html>
  );
}