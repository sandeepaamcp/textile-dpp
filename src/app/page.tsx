import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SectionCard } from "@/components/ui/section-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatBlock } from "@/components/ui/stat-block";
import { ProductCard } from "@/features/products/product-card";
import { productService } from "@/server/services/product-service";
import { Globe2, Leaf, Package2, ScanLine } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featuredProducts = await productService.getFeaturedProducts();

  return (
    <div className="space-y-20 py-10 sm:py-14">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <Badge tone="accent">Textile Digital Product Passport</Badge>
            <div className="space-y-6">
              <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-ink-950 sm:text-6xl lg:text-7xl">
                Beautiful textile transparency, structured for real product growth.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-ink-600">
                A production-structured platform for QR-linked textile passports with lifecycle data, composition, traceability,
                circularity, care, repair, and end-of-life guidance.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="rounded-full bg-forest-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-forest-700">
                Browse products
              </Link>
              <Link href="/about" className="rounded-full border border-sand-300 px-6 py-3 text-sm font-medium text-ink-800 transition hover:bg-white">
                Learn about DPP
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <StatBlock label="Products" value="8" helper="Rich textile passports ready to browse" />
              <StatBlock label="Lifecycle modules" value="11" helper="From composition to recycling" />
              <StatBlock label="Tech foundation" value="Clean" helper="Next.js, Prisma, PostgreSQL, Zod" />
            </div>
          </div>
          <SectionCard className="overflow-hidden bg-ink-950 text-white">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: ScanLine, title: "QR identity", description: "Each garment is linked to a stable public passport URL and QR payload." },
                { icon: Globe2, title: "Traceability", description: "Supply chain stages, transport movements, and actor notes are modeled." },
                { icon: Leaf, title: "Sustainability", description: "Environmental, social, health, animal, and circularity metrics are surfaced." },
                { icon: Package2, title: "Circular services", description: "Care, repair, modification, recycling, and end-of-life guidance are included." },
              ].map((item) => (
                <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                  <item.icon className="h-6 w-6 text-emerald-300" />
                  <h2 className="mt-4 text-xl font-semibold">{item.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-white/75">{item.description}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </Container>

      <Container className="space-y-8">
        <SectionHeading
          eyebrow="Featured passports"
          title="Stakeholder-ready examples"
          description="Garments with realistic product imagery, lifecycle sections, trust scores, and downstream circularity information."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>

      <Container>
        <SectionCard className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <SectionHeading eyebrow="Why DPP matters" title="A passport that can evolve with the product" />
          </div>
          <div className="grid gap-4 lg:col-span-2 md:grid-cols-3">
            {[
              "Public product identity with extensible stakeholder access controls.",
              "Structured lifecycle data for composition, sourcing, production, transport, care, and recovery.",
              "Admin-ready architecture so business, regulator, and supplier workflows can be added later.",
            ].map((text) => (
              <div key={text} className="rounded-3xl border border-sand-200 bg-sand-50/70 p-5 text-sm leading-7 text-ink-700">
                {text}
              </div>
            ))}
          </div>
        </SectionCard>
      </Container>
    </div>
  );
}
