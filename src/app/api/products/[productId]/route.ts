import { NextRequest, NextResponse } from "next/server";
import { ProductService } from "@/features/products/product.service";
import { getErrorMessage, requireAdminSession } from "@/lib/auth-guard";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ productId: string }> },
) {
  try {
    const { productId } = await params;
    let product = await ProductService.getById(productId);

    if (!product) {
      product = await ProductService.getBySlug(productId);
    }

    if (!product) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 },
      );
    }

    return NextResponse.json(product, { status: 200 });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: getErrorMessage(error) },
      { status: 500 },
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ productId: string }> },
) {
  const auth = await requireAdminSession();
  if ("error" in auth) return auth.error;

  try {
    const { productId } = await params;
    const body = await req.json();

    const updatedProduct = await ProductService.updateProduct(productId, body);
    return NextResponse.json(updatedProduct, { status: 200 });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: getErrorMessage(error) },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ productId: string }> },
) {
  const auth = await requireAdminSession();
  if ("error" in auth) return auth.error;

  try {
    const { productId } = await params;
    await ProductService.deactivateProduct(productId);
    return NextResponse.json({ message: "Producto desactivado correctamente" });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: getErrorMessage(error) },
      { status: 500 },
    );
  }
}
