import { Container } from "@/components/ui/container";
import { PassportShell } from "@/features/passport/passport-shell";
import { productService } from "@/server/services/product-service";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function PassportPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const passport = await productService.getPassportBySlug(slug);

  if (!passport) {
    notFound();
  }

  return (
    <Container className="py-10 sm:py-14">
      <PassportShell passport={passport} />
    </Container>
  );
}
