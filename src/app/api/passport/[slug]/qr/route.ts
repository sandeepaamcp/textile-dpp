import { createQrSvg } from "@/lib/qr";
import { productService } from "@/server/services/product-service";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const passport = await productService.getPassportBySlug(slug);

  if (!passport) {
    return new Response("Passport not found", { status: 404 });
  }

  const svg = await createQrSvg(passport.qrPayload);

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Content-Disposition": `inline; filename="${slug}-passport-qr.svg"`,
    },
  });
}
