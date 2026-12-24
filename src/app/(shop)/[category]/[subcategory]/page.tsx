export const revalidate = 3600;
import { Metadata } from "next";
import { categories } from "@/utils/categories";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import ProductListingClient from "../../../../components/ProductListingClient";
import { notFound } from "next/navigation";
import { ProductService } from "@/features/products/product.service";

type Props = {
  params: Promise<{ category: string; subcategory: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: categorySlug, subcategory: subcategorySlug } = await params;
  const categoryConfig = categories.find((c) => c.slug === categorySlug);
  if (!categoryConfig) {
    return { title: "Categoría no encontrada | Muebles Maldonado" };
  }
  const subcategoryConfig = categoryConfig.subcategories.find(
    (s) => s.sub === subcategorySlug,
  );
  if (!subcategoryConfig) {
    return { title: "Subcategoría no encontrada | Muebles Maldonado" };
  }

  const titleText = `${subcategoryConfig.label} a Medida y Modernos en Quito | Muebles Maldonado`;
  const descriptionText = `Diseño y fabricación de ${subcategoryConfig.label.toLowerCase()} a medida en Quito y Valles. Melamina Pelikano, Masisa y Edimca, envío e instalación directa de fábrica.`;
  const canonicalUrl = `https://www.mueblesmaldonadoec.com/${categorySlug}/${subcategorySlug}`;

  return {
    title: titleText,
    description: descriptionText,
    keywords: [
      subcategoryConfig.label,
      `${subcategoryConfig.label} Quito`,
      `${subcategoryConfig.label} modernos Ecuador`,
      `${categoryConfig.label} a medida`,
      "muebles de melamina Pelikano",
      "Muebles Maldonado",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: titleText,
      description: descriptionText,
      url: canonicalUrl,
      siteName: "Muebles Maldonado",
      locale: "es_EC",
      images: subcategoryConfig.imageSrc
        ? [{ url: subcategoryConfig.imageSrc }]
        : [],
      type: "website",
    },
  };
}

export default async function SubcategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string; subcategory: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { category: categorySlug, subcategory: subcategorySlug } = await params;
  const resolvedSearchParams = await searchParams;

  const categoryConfig = categories.find((c) => c.slug === categorySlug);
  if (!categoryConfig) return notFound();

  const subcategoryConfig = categoryConfig.subcategories.find(
    (s) => s.sub === subcategorySlug,
  );
  if (!subcategoryConfig) return notFound();

  const productsFromDB = await ProductService.getAll({
    category: categorySlug,
    subcategory: subcategorySlug,
  });

  const parseArrayParam = (param: string | string[] | undefined) => {
    if (!param) return [];
    if (Array.isArray(param)) return param;
    return param.split(",");
  };

  const initialFilters = {
    colors: parseArrayParam(resolvedSearchParams.colors),
    styles: parseArrayParam(resolvedSearchParams.styles),
    materials: parseArrayParam(resolvedSearchParams.materials),
    priceRange: resolvedSearchParams.maxPrice
      ? ([0, Number(resolvedSearchParams.maxPrice)] as [number, number])
      : undefined,
  };

  const pageUrl = `https://www.mueblesmaldonadoec.com/${categorySlug}/${subcategorySlug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${subcategoryConfig.label} a Medida en Quito`,
    description: `Catálogo de ${subcategoryConfig.label.toLowerCase()} modernos y a medida en melamina Pelikano, Masisa y Edimca en Quito, Ecuador.`,
    url: pageUrl,
    provider: {
      "@type": "FurnitureStore",
      name: "Muebles Maldonado",
      address: "Quito, Ecuador",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: "https://www.mueblesmaldonadoec.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: categoryConfig.label,
        item: `https://www.mueblesmaldonadoec.com/${categorySlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: subcategoryConfig.label,
        item: pageUrl,
      },
    ],
  };

  return (
    <main className="pt-20 md:pt-32 pb-16 bg-white dark:bg-[#050505] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <header className="mb-6 md:mb-10 pb-6 border-b border-zinc-100 dark:border-zinc-800/50">
          <Breadcrumbs
            steps={[
              { label: categoryConfig.label, href: `/${categorySlug}` },
              { label: subcategoryConfig.label },
            ]}
          />
          <div className="md:mt-4 max-w-4xl">
            <h1 className="text-3xl md:text-3xl lg:text-3xl font-medium text-black dark:text-white">
              {subcategoryConfig.label}
            </h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Fabricación directa a medida en Quito y Valles en melamina Pelikano, Masisa y Edimca con instalación y garantía.
            </p>
          </div>
        </header>

        <ProductListingClient
          initialProducts={JSON.parse(JSON.stringify(productsFromDB))}
          hideCategoryFilter={true}
          hideSubcategoryFilter={true}
          initialFilters={initialFilters}
        />
      </div>
    </main>
  );
}
