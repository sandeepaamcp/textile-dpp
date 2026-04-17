import { NextResponse } from "next/server";
import { adminProductEditorSchema } from "@/server/services/product-contracts";
import { productService } from "@/server/services/product-service";

export const dynamic = "force-dynamic";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const json = await request.json();
  const payload = adminProductEditorSchema.parse(json);
  const product = await productService.replaceProductPassport(id, payload);

  return NextResponse.json(product);
}
