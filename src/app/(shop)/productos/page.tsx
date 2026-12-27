import { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { SearchX } from "lucide-react";
import { ProductService } from "@/features/products/product.service";
import ProductListingClient from "@/components/ProductListingClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import ProductCard from "@/components/shop/product/ProductCard";
import { ProductWithRelations } from "@/types/product-service";
import {
  getCategoryLabel,
  getSubcategoryLabel,
  isCustomServiceSlug,
  SHOP_CATEGORY_SLUGS,
} from "@/utils/categories";

function parseListParam(param: string | string[] | undefined): string[] {
  if (!param) return [];
  const raw = Array.isArray(param) ? param : param.split(",");
  return raw.map((v) => v.trim()).filter(Boolean);
}

function parseNumberParam(param: string | string[] | undefined): number | undefined {
  if (!param) return undefined;
  const val = Array.isArray(param) ? param[0] : param;
  const num = Number(val);
  return Number.isFinite(num) && num >= 0 ? num : undefined;
}

export const metadata: Metadata = {
  title: "Tienda de Muebles Modernos en Quito | Dormitorio, Sala y Oficina | Muebles Maldonado",
  description:
    "Explora nuestra tienda de muebles de dormitorio, sala y oficina en melamina Pelikano, Masisa y Edimca en Quito: camas lineales, cómodas, veladores, muebles de TV, escritorios y libreros.",
  keywords: [
    "catálogo de muebles quito",
    "comprar muebles en ecuador",
    "muebles de dormitorio quito",
    "muebles de sala modernos",
    "muebles de oficina home office",
    "muebles maldonado",
  ],
  alternates: {
    canonical: "https://www.mueblesmaldonadoec.com/productos",
  },
  openGraph: {
    title: "Tienda de Muebles Modernos | Muebles Maldonado Quito",
    description:
      "Descubre camas, cómodas, veladores, muebles de TV, aparadores, escritorios y libreros fabricados a medida en Quito y Valles.",
    url: "https://www.mueblesmaldonadoec.com/productos",
    siteName: "Muebles Maldonado",
    locale: "es_EC",
    type: "website",
  },
};

export default async function ProductosPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = (Array.isArray(params.q) ? params.q[0] : params.q) || "";
  const discount = Array.isArray(params.discount)
    ? params.discount[0]
    : params.discount;

  const requestedCategories = parseListParam(params.category).map((c) =>
    c.toLowerCase(),
  );

  // Redirect legacy shop links targeting custom service categories (Cocina / Closets)
  if (
    requestedCategories.length === 1 &&
    isCustomServiceSlug(requestedCategories[0])
  ) {
    redirect(`/${requestedCategories[0]}`);
  }

  const validShopCategories = requestedCategories.filter((c) =>
    (SHOP_CATEGORY_SLUGS as readonly string[]).includes(c),
  );
  const requestedSubcategories = parseListParam(params.subcategory).map((s) =>
    s.toLowerCase(),
  );
  const requestedColors = parseListParam(params.colors);
  const requestedSizes = parseListParam(params.size);
  const requestedWidths = parseListParam(params.width);
  const requestedHeights = parseListParam(params.height);
  const requestedDrawers = parseListParam(params.drawers);
  const requestedStyles = parseListParam(params.styles);
  const requestedMaterials = parseListParam(params.materials);
  const minPrice = parseNumberParam(params.minPrice);
  const maxPrice = parseNumberParam(params.maxPrice);
  const sortParam = Array.isArray(params.sort) ? params.sort[0] : params.sort;
  const pageParam = parseNumberParam(params.page);

  // Load shoppable catalog pool strictly scoped to Dormitorio, Sala and Oficina
  // (excluding Cocina and Closets, and excluding legacy "comedores" until reclassified)
  let products = (await ProductService.getAll({
    allowedCategories: [...SHOP_CATEGORY_SLUGS],
    search: query || undefined,
  })) as unknown as ProductWithRelations[];

  products = products.filter((p) => {
    const sub = (p.subcategory || "").toLowerCase().trim();
    return sub !== "closets" && sub !== "comedores";
  });

  if (discount === "true") {
    products = products.filter((p) => (p.discount ?? 0) >= 10);
  }

  let suggestions: ProductWithRelations[] = [];
  if (products.length === 0) {
    suggestions = (await ProductService.getAll({
      allowedCategories: [...SHOP_CATEGORY_SLUGS],
      limit: 4,
    })) as unknown as ProductWithRelations[];
    suggestions = suggestions.filter((p) => {
      const sub = (p.subcategory || "").toLowerCase().trim();
      return sub !== "closets" && sub !== "comedores";
    });
  }

  const serializedProducts = JSON.parse(JSON.stringify(products));
  const serializedSuggestions = JSON.parse(JSON.stringify(suggestions));

  const initialFilters = {
    categories: validShopCategories,
    subcategories: requestedSubcategories,
    colors: requestedColors,
    sizes: requestedSizes,
    widths: requestedWidths,
    heights: requestedHeights,
    drawers: requestedDrawers,
    styles: requestedStyles,
    materials: requestedMaterials,
    priceRange:
      minPrice !== undefined || maxPrice !== undefined
        ? ([minPrice ?? 0, maxPrice ?? 0] as [number, number])
        : undefined,
    sortBy:
      sortParam === "price_asc" || sortParam === "price_desc"
        ? sortParam
        : "recent",
  };

  const singleCategoryLabel =
    validShopCategories.length === 1
      ? getCategoryLabel(validShopCategories[0])
      : null;
  const singleSubcategoryLabel =
    requestedSubcategories.length === 1
      ? getSubcategoryLabel(
          validShopCategories[0],
          requestedSubcategories[0],
        )
      : null;

  const heading = query
    ? `Buscas: "${query}"`
    : discount === "true"
      ? "Ofertas Especiales"
      : singleSubcategoryLabel
        ? singleSubcategoryLabel
        : singleCategoryLabel
          ? `Muebles de ${singleCategoryLabel}`
          : "Catálogo de Productos";

  const breadcrumbSteps = [
    { label: "Tienda", href: "/productos" },
    ...(singleCategoryLabel
      ? [
          {
            label: singleCategoryLabel,
            href: `/${validShopCategories[0]}`,
          },
        ]
      : []),
    ...(singleSubcategoryLabel
      ? [{ label: singleSubcategoryLabel }]
      : query
        ? [{ label: "Búsqueda" }]
        : []),
  ];

  return (
    <main className="pt-20 md:pt-32 pb-16 bg-white dark:bg-[#050505] min-h-screen">
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <header className="mb-8 border-b border-zinc-100 dark:border-zinc-900 pb-5">
          <Breadcrumbs steps={breadcrumbSteps} />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-none">
                {heading}
              </h1>
              <p className="mt-3 text-zinc-500 dark:text-zinc-400 text-sm">
                Dormitorio, sala y oficina en melamina de alta calidad fabricados en Quito.
              </p>
            </div>
          </div>
        </header>

        {products.length > 0 ? (
          <ProductListingClient
            initialProducts={serializedProducts}
            initialFilters={initialFilters}
            initialPage={pageParam && pageParam >= 1 ? Math.floor(pageParam) : 1}
          />
        ) : (
          <div className="space-y-16">
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 bg-zinc-50 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-6">
                <SearchX className="w-10 h-10 text-zinc-300 dark:text-zinc-700" />
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold text-zinc-900 dark:text-white">
                No encontramos lo que buscas
              </h2>
              <p className="text-zinc-500 mt-2 max-w-xs mx-auto text-sm">
                No hay resultados para{" "}
                <span className="font-bold">&quot;{query}&quot;</span>. Intenta
                con palabras más generales.
              </p>
              <Link
                href="/productos"
                className="mt-8 px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-black text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-all rounded-full"
              >
                Ver todos los productos
              </Link>
            </div>

            {serializedSuggestions.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-5 border-b border-zinc-100 dark:border-zinc-800/50 pb-4">
                  <h2 className="text-2xl md:text-3xl font-medium text-zinc-900 dark:text-white leading-none">
                    Productos que te{" "}
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037] dark:from-[#C4A482] dark:to-[#E0CCA7]">
                      podrían gustar
                    </span>
                  </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
                  {serializedSuggestions.map(
                    (product: ProductWithRelations, i: number) => (
                      <ProductCard key={product.id} product={product} index={i} />
                    ),
                  )}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
