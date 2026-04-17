import { Container } from "@/components/ui/container";
import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About Us" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-sand-200 bg-white">
      <Container className="flex flex-col gap-5 py-8 text-sm text-ink-600 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-ink-900">Textile Digital Product Passport</p>
          <p className="mt-1">A product by MBP Systems for trusted textile and fashion transparency.</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-forest-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
