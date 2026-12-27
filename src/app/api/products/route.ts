import { NextRequest, NextResponse } from "next/server";
import { ProductService } from "@/features/products/product.service";
import { getErrorMessage, requireAdminSession } from "@/lib/auth-guard";
import { SHOP_CATEGORY_SLUGS } from "@/utils/categories";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const getArrayParam = (key: string) => {
      const val = searchParams.get(key);
      return val ? val.split(",").map((v) => v.trim()).filter(Boolean) : [];
    };

    const categoriesParam = getArrayParam("categories");
    const categoryParam = searchParams.get("category") || undefined;
    const includeAll = searchParams.get("scope") === "all";
    const sortParam = searchParams.get("sort");
    const sortBy: "recent" | "price_asc" | "price_desc" =
      sortParam === "price_asc" || sortParam === "price_desc"
        ? sortParam
        : "recent";

    const filters = {
      allowedCategories: includeAll ? undefined : [...SHOP_CATEGORY_SLUGS],
      category: categoryParam,
      categories: categoriesParam.length > 0 ? categoriesParam : undefined,
      subcategory: searchParams.get("subcategory") || undefined,
      subcategories: getArrayParam("subcategories"),
      colors: getArrayParam("colors"),
      styles: getArrayParam("styles"),
      materials: getArrayParam("materials"),
      minPrice: searchParams.get("minPrice")
        ? parseFloat(searchParams.get("minPrice")!)
        : undefined,
      maxPrice: searchParams.get("maxPrice")
        ? parseFloat(searchParams.get("maxPrice")!)
        : undefined,
      search: searchParams.get("search") || searchParams.get("q") || undefined,
      sortBy,
    };

    const products = await ProductService.getAll(filters);
    return NextResponse.json(products, { status: 200 });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: getErrorMessage(error) },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminSession();
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();
    if (!body.name || !body.sku || !body.price) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios: name, sku, price" },
        { status: 400 },
      );
    }

    const newProduct = await ProductService.create(body);
    return NextResponse.json(newProduct, { status: 201 });
  } catch (error: unknown) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? (error as { code?: string }).code
        : undefined;
    if (code === "P2002") {
      return NextResponse.json(
        { error: "El SKU ya existe en la base de datos" },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: getErrorMessage(error) },
      { status: 500 },
    );
  }
}
