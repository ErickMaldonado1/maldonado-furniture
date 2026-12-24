import { Metadata } from "next";
import { ProductService } from "@/features/products/product.service";
import ProductListingClient from "@/components/ProductListingClient";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SearchX } from "lucide-react";
import Link from "next/link";
import ProductCard from "@/components/shop/product/ProductCard";
import { ProductWithRelations } from "@/types/product-service";

export const metadata: Metadata = {
  title: "Catálogo de Muebles Modernos a Medida en Quito | Muebles Maldonado",
  description:
    "Explora nuestro catálogo completo de muebles en melamina Pelikano, Masisa y Edimca en Quito: camas lineales, clósets, muebles de TV, escritorios y cocinas con envío e instalación.",
  keywords: [
    "catálogo de muebles quito",
    "comprar muebles en ecuador",
    "muebles modernos a medida",
    "muebles de melamina quito",
    "ofertas muebles maldonado",
  ],
  alternates: {
    canonical: "https://www.mueblesmaldonadoec.com/productos",
  },
  openGraph: {
    title: "Catálogo de Muebles Modernos a Medida | Muebles Maldonado Quito",
    description:
      "Descubre camas, clósets, muebles de TV, escritorios y cocinas fabricados a medida en Quito y Valles.",
    url: "https://www.mueblesmaldonadoec.com/productos",
    siteName: "Muebles Maldonado",
    locale: "es_EC",
    type: "website",
  },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; discount?: string }>;
}) {
  const { q: query = "", discount } = await searchParams;

  let products = await ProductService.getAll({
    search: query,
  });

  if (discount === "true") {
    products = products.filter((p) => (p.discount ?? 0) >= 10);
  }

  let suggestions: ProductWithRelations[] = [];
  if (products.length === 0) {
    suggestions = (await ProductService.getAll({
      limit: 4,
    })) as unknown as ProductWithRelations[];
  }

  const serialize = (p: ProductWithRelations) => ({
    ...JSON.parse(JSON.stringify(p)),
    price: Number(p.price),
    category: p.category || "Sin Categoría",
    subcategory: p.subcategory || "",
    color: p.variants?.[0]?.color || "",
    material: p.variants?.[0]?.material || "",
    style: "",
  });

  const serializedProducts = products.map((p) =>
    serialize(p as unknown as ProductWithRelations),
  );
  const serializedSuggestions = suggestions.map(serialize);

  return (
    <main className="pt-20 md:pt-32 pb-16 bg-white dark:bg-[#050505] min-h-screen">
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <header className="mb-10 border-b border-zinc-100 dark:border-zinc-900 pb-4">
          <Breadcrumbs
            steps={[
              { label: "Tienda", href: "/productos" },
              { label: "Búsqueda", href: "/productos" },
            ]}
          />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-6">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-none">
                {query
                  ? `Buscas: "${query}"`
                  : discount === "true"
                    ? "Ofertas Especiales"
                    : "Explorar Productos"}
              </h1>
              <p className="mt-3 text-zinc-500 font-medium italic text-sm">
                {products.length > 0 ? (
                  <>
                    Encontramos{" "}
                    <span className="text-zinc-900 dark:text-zinc-200 font-bold not-italic">
                      {products.length}
                    </span>{" "}
                    resultados
                  </>
                ) : (
                  "No hay coincidencias exactas"
                )}
              </p>
            </div>
          </div>
        </header>

        {products.length > 0 ? (
          <ProductListingClient initialProducts={serializedProducts} />
        ) : (
          <div className="space-y-20">
            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-500">
              <div className="w-20 h-20 bg-zinc-50 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-6">
                <SearchX className="w-10 h-10 text-zinc-300 dark:text-zinc-700" />
              </div>
              <h2 className="text-2xl md:text-3xl font-black  text-zinc-900 dark:text-white leading">
                No encontramos lo que buscas
              </h2>
              <p className="text-zinc-500 mt-2 max-w-xs mx-auto text-sm">
                No hay resultados para{" "}
                <span className="font-bold">&quot;{query}&quot;</span>. Intenta
                con palabras más generales.
              </p>
              <Link
                href="/productos"
                className="mt-8 px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-black text-xs font-black uppercase  hover:opacity-90 transition-all rounded-full"
              >
                Ver todos los productos
              </Link>
            </div>

            {serializedSuggestions.length > 0 && (
              <section className="animate-in fade-in duration-1000 delay-300">
                <div className="flex items-center justify-between mb-5 border-b border-zinc-100 dark:border-zinc-800/50 pb-4">
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-none">
                    Productos que te{" "}
                    <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037] dark:from-[#C4A482] dark:to-[#E0CCA7]">
                      podrían gustar
                    </span>
                  </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
                  {serializedSuggestions.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
