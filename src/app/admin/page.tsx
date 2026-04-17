import { Container } from "@/components/ui/container";
import { SectionCard } from "@/components/ui/section-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductIntakeForm } from "@/features/admin/product-intake-form";
import { logoutAction } from "@/app/login/actions";
import { productService } from "@/server/services/product-service";
import { isAdminAuthenticated } from "@/server/auth/admin-access";
import Link from "next/link";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/login?next=/admin");
  }

  const bootstrap = await productService.getAdminBootstrap();

  return (
    <Container className="space-y-8 py-10 sm:py-14">
      <SectionHeading
        eyebrow="Administration"
        title="Product management console"
        description="Create draft products and extend the existing foundation with richer operational workflows over time."
      />
      <SectionCard>
        <ProductIntakeForm brands={bootstrap.brands} />
      </SectionCard>
      <SectionCard className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-ink-950">Session</h2>
          <p className="mt-2 text-sm text-ink-600">You are signed in to the admin console.</p>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            className="rounded-full bg-forest-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-forest-700"
          >
            Logout
          </button>
        </form>
      </SectionCard>
      <SectionCard>
        <h2 className="text-2xl font-semibold text-ink-950">Current products</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {bootstrap.products.map((product) => (
            <div key={product.id} className="rounded-3xl border border-sand-200 p-4">
              <p className="text-xs uppercase tracking-[0.25em] text-ink-500">{product.brandName}</p>
              <h3 className="mt-2 text-lg font-semibold text-ink-950">{product.name}</h3>
              <p className="mt-2 text-sm text-ink-600">{product.summary}</p>
              <div className="mt-4 flex gap-3">
                <Link
                  href={`/admin/products/${product.id}`}
                  className="rounded-full bg-forest-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-forest-700"
                >
                  Manage passport
                </Link>
                <Link
                  href={`/passport/${product.slug}`}
                  className="rounded-full border border-sand-300 px-4 py-2 text-sm font-medium text-ink-800 transition hover:bg-sand-50"
                >
                  View public page
                </Link>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </Container>
  );
}
