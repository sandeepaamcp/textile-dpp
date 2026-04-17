import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Textile Digital Product Passport",
  description: "Production-structured full-stack platform for a textile Digital Product Passport.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen bg-cream text-ink-950">
        <div className="relative min-h-screen">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(circle_at_top,rgba(97,137,126,0.22),transparent_40%),linear-gradient(180deg,rgba(243,239,231,0.8),rgba(243,239,231,0))]" />
          <SiteHeader />
          <main className="relative z-10 pb-16">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
