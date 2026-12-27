export const revalidate = 3600;
import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  categories,
  OPTIONAL_SUBCATEGORIES,
  type SubCategory,
} from "@/utils/categories";
import { SUBCATEGORY_SEO } from "@/utils/seo-content";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import ProductListingClient from "../../../../components/ProductListingClient";
import { ServiceFaqSection } from "@/components/shop/custom/ServiceFaqSection";
import { ProductService } from "@/features/products/product.service";

type Props = {
  params: Promise<{ category: string; subcategory: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const LEGACY_ALLOWED_SUBCATEGORIES: Record<string, SubCategory> = {
  comedores: {
    sub: "comedores",
    label: "Comedores",
    href: "/sala/comedores",
    imageSrc:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190710/comedor_sm9shq.webp",
    imageAlt: "Comedores modernos en Quito y Ecuador",
  },
};

function resolveSubcategory(categorySlug: string, subcategorySlug: string) {
  const categoryConfig = categories.find((c) => c.slug === categorySlug);
  if (!categoryConfig) return null;

  const subConfig =
    categoryConfig.subcategories.find((s) => s.sub === subcategorySlug) ||
    (OPTIONAL_SUBCATEGORIES[categorySlug] || []).find(
      (s) => s.sub === subcategorySlug,
    ) ||
    (categorySlug === "sala"
      ? LEGACY_ALLOWED_SUBCATEGORIES[subcategorySlug]
      : undefined);

  if (!subConfig) return null;
  return { categoryConfig, subcategoryConfig: subConfig };
}

function parseArrayParam(param: string | string[] | undefined): string[] {
  if (!param) return [];
  const list = Array.isArray(param) ? param : param.split(",");
  return list.map((v) => v.trim()).filter(Boolean);
}

function parseNumberParam(param: string | string[] | undefined): number | undefined {
  if (!param) return undefined;
  const raw = Array.isArray(param) ? param[0] : param;
  const num = Number(raw);
  return Number.isFinite(num) && num >= 0 ? num : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: categorySlug, subcategory: subcategorySlug } = await params;
  const resolved = resolveSubcategory(categorySlug, subcategorySlug);
  if (!resolved) {
    return { title: "Subcategoría no encontrada | Muebles Maldonado" };
  }

  const { categoryConfig, subcategoryConfig } = resolved;
  const seo = SUBCATEGORY_SEO[subcategorySlug];
  const titleText =
    seo?.title ||
    `${subcategoryConfig.label} Modernos en Quito y Ecuador | Muebles Maldonado`;
  const descriptionText =
    seo?.description ||
    `Diseño y fabricación de ${subcategoryConfig.label.toLowerCase()} a medida en Quito, Valles y todo Ecuador. Melamina Pelikano, Masisa y Edimca con garantía directa de fábrica.`;
  const canonicalUrl = `https://www.mueblesmaldonadoec.com/${categorySlug}/${subcategorySlug}`;

  return {
    title: titleText,
    description: descriptionText,
    keywords: seo?.keywords || [
      subcategoryConfig.label,
      `${subcategoryConfig.label} Quito`,
      `${subcategoryConfig.label} Ecuador`,
      `${categoryConfig.label} a medida`,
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
    twitter: {
      card: "summary_large_image",
      title: titleText,
      description: descriptionText,
      images: subcategoryConfig.imageSrc ? [subcategoryConfig.imageSrc] : [],
    },
  };
}

export default async function SubcategoryPage({ params, searchParams }: Props) {
  const { category: categorySlug, subcategory: subcategorySlug } = await params;
  const resolvedSearchParams = await searchParams;

  const resolved = resolveSubcategory(categorySlug, subcategorySlug);
  if (!resolved) return notFound();

  const { categoryConfig, subcategoryConfig } = resolved;
  const seo = SUBCATEGORY_SEO[subcategorySlug];

  const productsFromDB = await ProductService.getAll({
    category: categorySlug,
    subcategory: subcategorySlug,
  });

  const minPrice = parseNumberParam(resolvedSearchParams.minPrice);
  const maxPrice = parseNumberParam(resolvedSearchParams.maxPrice);
  const sortParam = Array.isArray(resolvedSearchParams.sort)
    ? resolvedSearchParams.sort[0]
    : resolvedSearchParams.sort;
  const pageParam = parseNumberParam(resolvedSearchParams.page);

  const initialFilters = {
    colors: parseArrayParam(resolvedSearchParams.colors),
    sizes: parseArrayParam(resolvedSearchParams.size),
    widths: parseArrayParam(resolvedSearchParams.width),
    heights: parseArrayParam(resolvedSearchParams.height),
    drawers: parseArrayParam(resolvedSearchParams.drawers),
    styles: parseArrayParam(resolvedSearchParams.styles),
    materials: parseArrayParam(resolvedSearchParams.materials),
    priceRange:
      minPrice !== undefined || maxPrice !== undefined
        ? ([minPrice ?? 0, maxPrice ?? 0] as [number, number])
        : undefined,
    sortBy:
      sortParam === "price_asc" || sortParam === "price_desc"
        ? sortParam
        : "recent",
  };

  const pageUrl = `https://www.mueblesmaldonadoec.com/${categorySlug}/${subcategorySlug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: seo?.title || `${subcategoryConfig.label} en Quito y Ecuador`,
    description:
      seo?.description ||
      `Catálogo de ${subcategoryConfig.label.toLowerCase()} modernos y a medida en Quito y todo Ecuador.`,
    url: pageUrl,
    areaServed: [
      { "@type": "City", name: "Quito" },
      { "@type": "Country", name: "Ecuador" },
    ],
    provider: {
      "@type": "FurnitureStore",
      name: "Muebles Maldonado",
      telephone: "+593959504842",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sector Condado Alto",
        addressLocality: "Quito",
        addressRegion: "Pichincha",
        addressCountry: "EC",
      },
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

  const faqJsonLd =
    seo?.faqs && seo.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: seo.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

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
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <header className="mb-6 md:mb-10 pb-6 border-b border-zinc-100 dark:border-zinc-800/50">
          <Breadcrumbs
            steps={[
              { label: categoryConfig.label, href: `/${categorySlug}` },
              { label: subcategoryConfig.label },
            ]}
          />
          <div className="md:mt-4 max-w-4xl space-y-2">
            <h1 className="text-3xl md:text-4xl font-medium text-black dark:text-white">
              {subcategoryConfig.label}
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {seo?.introText ||
                `Fabricación directa a medida en Quito y todo Ecuador en melamina Pelikano, Masisa y Edimca con instalación y garantía.`}
            </p>
            <p className="text-xs font-medium uppercase tracking-wider text-[#4A3728] dark:text-[#D4B896]">
              {seo?.coverageNote ||
                "Entrega e instalación en Quito y Valles · Envíos a Ecuador"}
            </p>
          </div>
        </header>

        <ProductListingClient
          initialProducts={JSON.parse(JSON.stringify(productsFromDB))}
          hideCategoryFilter={true}
          hideSubcategoryFilter={true}
          initialFilters={initialFilters}
          initialPage={pageParam && pageParam >= 1 ? Math.floor(pageParam) : 1}
          lockedCategorySlug={categorySlug}
          lockedSubcategorySlug={subcategorySlug}
        />

        {seo?.faqs && seo.faqs.length > 0 && (
          <div className="mt-14">
            <ServiceFaqSection
              title={`Preguntas frecuentes sobre ${subcategoryConfig.label.toLowerCase()}`}
              faqs={seo.faqs}
            />
          </div>
        )}
      </div>
    </main>
  );
}
