export const revalidate = 3600;
import { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiCheck, FiArrowRight, FiMapPin } from "react-icons/fi";
import {
  categories,
  customServices,
  OPTIONAL_SUBCATEGORIES,
  type CustomServicePage,
  type ShopCategorySlug,
} from "@/utils/categories";
import { CATEGORY_SEO } from "@/utils/seo-content";
import ProductCard from "@/components/shop/product/ProductCard";
import { CategoryInquiryForm } from "@/components/shop/custom/CategoryInquiryForm";
import RecentProjects from "@/app/(shop)/[category]/RecentProjects";
import { SpecializedQuoteForm } from "@/components/shop/custom/SpecializedQuoteForm";
import { AdditionalCustomLines } from "@/components/shop/custom/AdditionalCustomLines";
import { ServiceFaqSection } from "@/components/shop/custom/ServiceFaqSection";
import { Squares2X2 } from "@/utils/icons/social";
import { ProductService } from "@/features/products/product.service";
import { getDailySeed, shuffleProjects } from "@/utils/proyectos";
import prisma from "@/lib/prisma";

function resolveCategoryConfig(slug: string) {
  const customService = customServices.find((s) => s.slug === slug);
  if (customService) {
    return {
      isService: true as const,
      service: customService,
      config: {
        label: customService.label,
        slug: customService.slug,
        featuredContent: [{ imageSrc: customService.heroImage }],
        subcategories: [],
      },
      queryKey: slug,
    };
  }

  const mainCategory = categories.find((c) => c.slug === slug);
  if (mainCategory) {
    return {
      isService: false as const,
      service: null,
      config: mainCategory,
      queryKey: slug,
    };
  }

  return null;
}

type Props = {
  params: Promise<{ category: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const resolved = resolveCategoryConfig(categorySlug);

  if (!resolved) return { title: "Categoría no encontrada" };

  const { config: categoryConfig } = resolved;
  const seo = CATEGORY_SEO[categorySlug];

  const title =
    seo?.title ||
    `${categoryConfig.label} Modernos a Medida en Quito y Ecuador | Muebles Maldonado`;
  const description =
    seo?.description ||
    `Explora nuestra línea exclusiva de ${categoryConfig.label} en Quito y todo Ecuador. Diseños modernos y personalizados en melamina con garantía directa de fábrica.`;

  return {
    title,
    description,
    keywords: seo?.keywords || [
      categoryConfig.label,
      `${categoryConfig.label} quito`,
      `${categoryConfig.label} ecuador`,
      "muebles maldonado",
    ],
    alternates: {
      canonical: `https://www.mueblesmaldonadoec.com/${categorySlug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.mueblesmaldonadoec.com/${categorySlug}`,
      siteName: "Muebles Maldonado",
      images: [{ url: categoryConfig.featuredContent[0]?.imageSrc || "" }],
      locale: "es_EC",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [categoryConfig.featuredContent[0]?.imageSrc || ""],
    },
  };
}

async function getPublishedOptionalSubcategories(categorySlug: string) {
  const candidates = OPTIONAL_SUBCATEGORIES[categorySlug] || [];
  if (candidates.length === 0) return [];
  try {
    const active = await prisma.product.findMany({
      where: {
        isActive: true,
        category: { equals: categorySlug, mode: "insensitive" },
        subcategory: { in: candidates.map((c) => c.sub) },
      },
      select: { subcategory: true },
    });
    const present = new Set(
      active.map((p) => p.subcategory?.toLowerCase().trim()).filter(Boolean),
    );
    return candidates.filter((c) => present.has(c.sub));
  } catch {
    return [];
  }
}

async function SuspendedProductGrid({ queryKey }: { queryKey: string }) {
  const allCategoryProducts = await ProductService.getAll({
    category: queryKey,
  });

  const productsFromDB = shuffleProjects(
    allCategoryProducts,
    getDailySeed(),
  ).slice(0, 8);

  if (productsFromDB.length === 0) {
    return (
      <div className="text-center py-24 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl">
        <p className="text-zinc-400 uppercase tracking-wider text-xs font-semibold">
          Próximamente más modelos exclusivos
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
      {productsFromDB.map((product, i) => (
        <ProductCard
          key={product.id}
          product={JSON.parse(JSON.stringify(product))}
          index={i}
        />
      ))}
    </div>
  );
}

function CustomServiceSections({ service }: { service: CustomServicePage }) {
  const seo = CATEGORY_SEO[service.slug];

  return (
    <>
      <section className="py-10 md:py-16 bg-white dark:bg-[#050505] border-t border-zinc-100 dark:border-zinc-900">
        <div className="max-w-360 mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800/60 pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#4A3728] dark:text-[#D4B896]">
                {service.badge}
              </span>
              <h2 className="mt-1 text-2xl md:text-3xl font-medium text-zinc-900 dark:text-white leading-tight">
                Diseño y fabricación personalizada
              </h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md md:text-right">
              Cada proyecto se cotiza y fabrica a la medida de tu espacio en MDP estándar o RH tropical
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {service.materialComparison.map((mat) => (
              <div
                key={mat.name}
                className={`p-6 sm:p-7 rounded-3xl border space-y-4 ${
                  mat.highlighted
                    ? "border-[#4A3728] bg-[#FAF9F7] dark:border-[#D4B896]/60 dark:bg-zinc-900/70"
                    : "border-zinc-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-900/40"
                }`}
              >
                <div className="space-y-1.5">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider ${
                      mat.highlighted
                        ? "bg-[#4A3728] text-white dark:bg-[#D4B896] dark:text-zinc-950"
                        : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {mat.badge}
                  </span>
                  <h3 className="text-xl font-medium text-zinc-900 dark:text-white">
                    {mat.name}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {mat.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-1">
                  {mat.idealFor.map((use) => (
                    <li
                      key={use}
                      className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <FiCheck
                        className="w-4 h-4 text-[#4A3728] dark:text-[#D4B896] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{use}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.features.map((feat) => (
              <div
                key={feat.title}
                className="p-5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-[#FAF9F7] dark:bg-zinc-900/40 space-y-2"
              >
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 p-6 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-4">
              <h3 className="text-lg font-medium text-zinc-900 dark:text-white">
                Especificaciones y acabados
              </h3>
              <ul className="space-y-2.5">
                {service.materials.map((mat) => (
                  <li
                    key={mat}
                    className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <FiCheck
                      className="w-4 h-4 text-[#4A3728] dark:text-[#D4B896] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/catalogo-colores"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A3728] dark:text-[#D4B896] hover:underline"
                >
                  <span>Explorar catálogo de colores</span>
                  <FiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.processSteps.map((st) => (
                  <div
                    key={st.step}
                    className="p-5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-[#FAF9F7] dark:bg-zinc-900/40 space-y-1.5"
                  >
                    <span className="text-lg font-mono font-semibold text-[#4A3728] dark:text-[#D4B896]">
                      {st.step}
                    </span>
                    <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">
                      {st.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {st.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl border border-zinc-200/70 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A3728] dark:text-[#D4B896] mr-1">
                  <FiMapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  Cobertura:
                </span>
                {service.coverageAreas.map((area) => (
                  <span
                    key={area}
                    className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <RecentProjects categorySlug={service.slug} />

      <AdditionalCustomLines />

      <SpecializedQuoteForm serviceSlug={service.slug} />

      {seo?.faqs && seo.faqs.length > 0 && (
        <ServiceFaqSection
          title={`Preguntas frecuentes sobre ${service.label.toLowerCase()} a medida`}
          faqs={seo.faqs}
        />
      )}
    </>
  );
}

export default async function CategoryPage({ params }: Props) {
  const { category: categorySlug } = await params;
  const resolved = resolveCategoryConfig(categorySlug);

  if (!resolved) return notFound();

  const { config: categoryConfig, queryKey, isService, service } = resolved;

  const optionalSubs = isService
    ? []
    : await getPublishedOptionalSubcategories(categorySlug);
  const displayedSubcategories = [
    ...(categoryConfig.subcategories || []),
    ...optionalSubs,
  ];

  const heroImage = categoryConfig.featuredContent[0]?.imageSrc;
  const seo = CATEGORY_SEO[categorySlug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": isService ? "Service" : "CollectionPage",
    name: seo?.title || categoryConfig.label,
    description:
      seo?.description ||
      `Colección de ${categoryConfig.label} a medida en Quito y Ecuador.`,
    url: `https://www.mueblesmaldonadoec.com/${categorySlug}`,
    image:
      heroImage ||
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769127395/cocina_stp9o1.webp",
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

  const breadcrumbsJsonLd = {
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
    <main className="pt-20 md:pt-28 lg:pt-32 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <section className="bg-white dark:bg-[#050505]">
        <div className="max-w-340 mx-auto flex flex-col lg:flex-row h-auto lg:min-h-[400px]">
          <div className="w-full lg:w-1/2 p-5 sm:p-8 lg:p-16 flex flex-col justify-center">
            <div className="space-y-4">
              {isService && service && (
                <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#4A3728] dark:text-[#D4B896]">
                  {service.badge} · Quito y Ecuador
                </span>
              )}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium text-zinc-900 dark:text-white leading-tight">
                {isService
                  ? `${categoryConfig.label} a Medida`
                  : categoryConfig.label}
              </h1>
              <div className="max-w-lg space-y-4">
                <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {seo?.introHtmlText ||
                    `Explora nuestra selección exclusiva de ${categoryConfig.label} fabricados a medida en Quito y todo Ecuador.`}
                </p>

                {seo?.highlights && seo.highlights.length > 0 && (
                  <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                    {seo.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <FiCheck
                          className="w-4 h-4 text-[#4A3728] dark:text-[#D4B896] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap gap-3 pt-1">
                  {isService ? (
                    <>
                      <a
                        href="#cotizar-proyecto"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4A3728] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#3a2b20] transition-colors"
                      >
                        Solicitar cotización
                        <FiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <Link
                        href="/catalogo-colores"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-semibold uppercase tracking-wider hover:border-[#4A3728] transition-colors"
                      >
                        Ver colores y acabados
                      </Link>
                    </>
                  ) : (
                    <Link
                      href={`/productos?category=${queryKey}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity"
                    >
                      Ver todos los productos
                      <FiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 h-72 lg:h-auto relative">
            {heroImage && (
              <Image
                src={heroImage}
                fill
                priority
                className="object-cover"
                alt={service?.heroAlt || `${categoryConfig.label} modernos en Quito y Ecuador`}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            )}
          </div>
        </div>
      </section>

      {isService && service ? (
        <CustomServiceSections service={service} />
      ) : (
        <>
          <section className="py-8 md:py-14 bg-white dark:bg-[#050505]">
            <div className="max-w-360 mx-auto px-4 sm:px-6">
              <div className="flex items-center justify-between mb-6 md:mb-10 border-b border-zinc-100 dark:border-zinc-800/50 pb-6">
                <div className="flex items-center gap-3">
                  <Squares2X2 className="w-5 h-5 text-[#4A3728]" />
                  <h2 className="text-2xl md:text-2xl lg:text-3xl font-medium text-zinc-900 dark:text-white leading-none">
                    Líneas Especializadas
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                {displayedSubcategories.map((sub) => (
                  <Link
                    key={sub.sub}
                    href={sub.href}
                    className="group flex flex-col items-center gap-2.5 p-2.5 rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 bg-[#FAF9F7]/60 dark:bg-zinc-900/40 hover:border-[#4A3728]/50 dark:hover:border-[#D4B896]/50 hover:shadow-sm transition-all duration-300"
                  >
                    <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-white dark:bg-zinc-900 relative">
                      <Image
                        src={sub.imageSrc}
                        fill
                        className="p-2 object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                        alt={sub.imageAlt || sub.label}
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 28vw, 220px"
                      />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white text-center transition-colors pb-1">
                      {sub.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="py-8 md:py-14 bg-white dark:bg-[#050505]">
            <div className="max-w-360 mx-auto px-4 sm:px-6">
              <div className="flex items-center justify-between mb-6 md:mb-10 border-b border-zinc-100 dark:border-zinc-800/50 pb-6">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-none">
                  Productos{" "}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037]">
                    Destacados
                  </span>
                </h2>
                <Link
                  href={`/productos?category=${queryKey}`}
                  className="group flex items-center gap-2 text-sm md:text-base hover:text-[#4A3728] dark:hover:text-zinc-300 transition-all"
                  aria-label={`Ver todos los productos de ${categoryConfig.label}`}
                >
                  <span className="hidden sm:inline">VER TODOS</span>
                  <span className="sm:hidden">VER</span>
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform text-[#4A3728]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </div>

              <Suspense
                fallback={
                  <div className="h-96 w-full animate-pulse bg-zinc-100 dark:bg-zinc-900 rounded-xl" />
                }
              >
                <SuspendedProductGrid queryKey={queryKey} />
              </Suspense>
            </div>
          </section>

          <CategoryInquiryForm categorySlug={categorySlug as ShopCategorySlug} />
        </>
      )}
    </main>
  );
}
