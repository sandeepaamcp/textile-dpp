import { productRepository } from "@/server/repositories/product-repository";
import { productService } from "@/server/services/product-service";
import { createProductSchema } from "@/server/services/product-contracts";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const product = await productRepository.findById(id);

  if (!product) {
    return NextResponse.json({ message: "Product not found" }, { status: 404 });
  }

  return NextResponse.json(product);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const json = await request.json();
  const payload = createProductSchema.partial().parse(json);
  const product = await productService.updateProduct(id, payload);

  return NextResponse.json(product);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  await productService.deleteProduct(id);

  return new NextResponse(null, { status: 204 });
}
