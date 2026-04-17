import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductFilters } from "@/features/products/product-filters";
import { ProductCard } from "@/features/products/product-card";
import { productService } from "@/server/services/product-service";

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const { filterOptions, filters, products } = await productService.getProductListing(resolvedSearchParams);

  return (
    <div className="space-y-10 py-10 sm:py-14">
      <Container className="space-y-4">
        <SectionHeading
          eyebrow="Product library"
          title="Browse textile product passports"
          description="Filter by brand, material, country, certification, recyclability, and circularity strategy."
        />
      </Container>
      <Container>
        <ProductFilters filterOptions={filterOptions} current={filters} />
      </Container>
      <Container className="space-y-5">
        <p className="text-sm text-ink-600">{products.length} product passport{products.length === 1 ? "" : "s"} available.</p>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </div>
  );
}
