import { productService } from "@/server/services/product-service";
import { createProductSchema } from "@/server/services/product-contracts";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const { products } = await productService.getProductListing({});
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const json = await request.json();
  const payload = createProductSchema.parse(json);
  const product = await productService.createProduct(payload);

  return NextResponse.json(product, { status: 201 });
}
