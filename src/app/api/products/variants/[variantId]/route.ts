import { NextRequest, NextResponse } from "next/server";
import { ProductService } from "@/features/products/product.service";
import { getErrorMessage, requireAdminSession } from "@/lib/auth-guard";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ variantId: string }> },
) {
  const auth = await requireAdminSession();
  if ("error" in auth) return auth.error;

  try {
    const { variantId } = await params;
    const body = await req.json();

    if (!variantId) {
      return NextResponse.json(
        { error: "ID de variante requerido" },
        { status: 400 },
      );
    }
    const updated = await ProductService.updateVariant(variantId, body);
    return NextResponse.json(updated, { status: 200 });
  } catch (error: unknown) {
    console.error("Error actualizando variante:", error);
    return NextResponse.json(
      { error: "No se pudo actualizar la variante: " + getErrorMessage(error) },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ variantId: string }> },
) {
  const auth = await requireAdminSession();
  if ("error" in auth) return auth.error;

  try {
    const { variantId } = await params;
    await ProductService.deleteVariant(variantId);
    return NextResponse.json({ message: "Variante eliminada correctamente" });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: getErrorMessage(error, "Error desconocido") },
      { status: 500 },
    );
  }
}
