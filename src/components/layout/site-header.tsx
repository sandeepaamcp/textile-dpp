import { Container } from "@/components/ui/container";
import { logoutAction } from "@/app/login/actions";
import { isAdminAuthenticated } from "@/server/auth/admin-access";
import Link from "next/link";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About DPP" },
];

export async function SiteHeader() {
  const authenticated = await isAdminAuthenticated();

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-cream/80 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-900 text-sm font-semibold text-white shadow-lg shadow-forest-900/20">
            TD
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-ink-500">Textile DPP</p>
            <p className="text-base font-semibold tracking-tight text-ink-950">Passport Platform</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-ink-700 transition hover:text-forest-700">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href={authenticated ? "/admin" : "/login?next=/admin"}
            className="rounded-full border border-sand-300 px-4 py-2 text-sm font-medium text-ink-800 transition hover:bg-white"
          >
            {authenticated ? "Admin Console" : "Admin Login"}
          </Link>
          {authenticated ? (
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-full bg-forest-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-forest-700"
              >
                Logout
              </button>
            </form>
          ) : null}
        </div>
      </Container>
    </header>
  );
}
