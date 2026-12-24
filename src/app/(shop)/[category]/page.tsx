export const revalidate = 3600;
import { Metadata } from "next";
import Image from "next/image";
import { categories } from "@/utils/categories";
import ProductCard from "@/components/shop/product/ProductCard";
import { ContactForm } from "@/components/shop/contact/ContactForm";
import RecentProjects from "@/app/(shop)/[category]/RecentProjects"; 
import Link from "next/link";
import { notFound } from "next/navigation";
import { Squares2X2 } from "@/utils/icons/social";
import { ProductService } from "@/features/products/product.service";
import { getDailySeed, shuffleProjects } from "@/utils/proyectos";

const seoContent: Record<
  string,
  {
    prefix: string;
    content: React.ReactNode;
    title: string;
    description: string;
  }
> = {
  dormitorio: {
    prefix: "Proyectamos tu",
    title: "Muebles de Dormitorio Modernos en Quito | Camas, Cómodas y Veladores | Muebles Maldonado",
    description:
      "Diseño y fabricación de camas lineales, cómodas, veladores y clósets a medida en Quito y Valles. Melamina Pelikano y tonos cálidos con instalación.",
    content: (
      <p className="text-justify text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        En <strong>Muebles Maldonado</strong> fabricamos{" "}
        <strong>camas lineales modernas, cómodas, veladores y clósets a medida en Quito</strong>. Confort contemporáneo en melamina Pelikano y Masisa con acabados cálidos y garantía directa de taller.
      </p>
    ),
  },
  closets: {
    prefix: "Diseñamos tu",
    title:
      "Clósets Modernos a Medida en Quito | Walking Closets y Roperos | Muebles Maldonado",
    description:
      "Especialistas en clósets modernos, walking closets y roperos de melamina a medida en Quito, Cumbayá y Valles. Optimiza tu dormitorio con diseño funcional.",
    content: (
      <p className="text-justify text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        Creamos <strong>clósets y walking closets personalizados en Quito</strong> con
        distribución inteligente para espacios pequeños y amplios, maximizando cada centímetro con herrajes de cierre lento y acabados de alta gama.
      </p>
    ),
  },
  sala: {
    prefix: "Creamos tu",
    title: "Muebles de Sala Modernos en Quito | Muebles de TV, Aparadores y Mesas | Muebles Maldonado",
    description:
      "Muebles de sala modernos a medida en Quito: paneles y muebles de TV, aparadores y mesas de centro en melamina Pelikano con envío e instalación.",
    content: (
      <p className="text-justify text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        Diseñamos{" "}
        <strong>
          muebles de sala modernos en Quito, paneles y muebles de TV, aparadores y mesas de centro
        </strong>{" "}
        que combinan calidez contemporánea, líneas limpias y funcionalidad para departamentos y casas.
      </p>
    ),
  },
  cocina: {
    prefix: "Diseñamos tu",
    title:
      "Cocinas Integrales Modernas en Quito | Melamina RH Resistente a Humedad | Muebles Maldonado",
    description:
      "Fabricación de muebles de cocina integrales en Quito en melamina RH resistente a la humedad (Pelikano, Masisa, Edimca). Diseño 3D, asesoría e instalación.",
    content: (
      <p className="text-justify text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        Proyectamos e instalamos tu{" "}
        <strong>cocina integral moderna en Quito con melamina RH resistente a la humedad</strong>, herrajes de alto tráfico y distribución ergonómica adaptada a tu espacio.
      </p>
    ),
  },
  oficina: {
    prefix: "Equipamos tu",
    title: "Muebles de Oficina y Home Office en Quito | Escritorios y Libreros | Muebles Maldonado",
    description:
      "Escritorios modernos, estaciones de home office, libreros y archivadores a medida en Quito. Mobiliario ergonómico en melamina de alta resistencia.",
    content: (
      <p className="text-justify text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        Optimiza tu productividad con{" "}
        <strong>escritorios modernos para home office, libreros y archivadores a medida en Quito</strong>, fabricados en melamina de alta resistencia con diseño limpio y funcional.
      </p>
    ),
  },
};

function resolveCategoryConfig(slug: string) {
  const mainCategory = categories.find((c) => c.slug === slug);
  if (mainCategory) {
    return { config: mainCategory, queryKey: slug, isSub: false };
  }

  for (const cat of categories) {
    const subCat = cat.subcategories.find((sub) => {
      const segments = sub.href.split("/").filter(Boolean);
      return segments[segments.length - 1] === slug;
    });

    if (subCat) {
      return {
        config: {
          label: subCat.label,
          slug: slug,
          featuredContent: [{ imageSrc: subCat.imageSrc }],
          subcategories: cat.subcategories,
        },
        queryKey: slug,
        isSub: true,
      };
    }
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
  const data = seoContent[categorySlug];

  const title = data?.title || `${categoryConfig.label} Modernos a Medida | Muebles Maldonado`;
  const description = data?.description || `Explora nuestra línea exclusiva de ${categoryConfig.label} en Quito. Diseños modernos y personalizados para tu hogar.`;

  return {
    title,
    description,
    keywords: [
      categoryConfig.label,
      `${categoryConfig.label} quito`,
      `${categoryConfig.label} a medida quito`,
      `${categoryConfig.label} modernos ecuador`,
      "muebles de melamina pelikano",
      "muebles para departamentos pequeños quito",
      "muebles maldonado",
      "fabricantes de muebles quito"
    ],
    alternates: { canonical: `https://www.mueblesmaldonadoec.com/${categorySlug}` },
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

import { Suspense } from "react";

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

export default async function CategoryPage({ params }: Props) {
  const { category: categorySlug } = await params;
  const resolved = resolveCategoryConfig(categorySlug);

  if (!resolved) return notFound();

  const { config: categoryConfig, queryKey } = resolved;

  const heroImage = categoryConfig.featuredContent[0]?.imageSrc;
  const data = seoContent[categorySlug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": data?.title || categoryConfig.label,
    "description": data?.description || `Colección de ${categoryConfig.label} a medida en Quito.`,
    "url": `https://www.mueblesmaldonadoec.com/${categorySlug}`,
    "image": heroImage || "https://res.cloudinary.com/dwvruzkll/image/upload/v1769127395/cocina_stp9o1.webp",
    "provider": {
      "@type": "FurnitureStore",
      "name": "Muebles Maldonado",
      "address": "Quito, Ecuador"
    }
  };

  const breadcrumbsJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Inicio",
        "item": "https://www.mueblesmaldonadoec.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": categoryConfig.label,
        "item": `https://www.mueblesmaldonadoec.com/${categorySlug}`
      }
    ]
  };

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
      <section className="bg-white dark:bg-[#050505]">
        <div className="max-w-340 mx-auto flex flex-col lg:flex-row h-auto lg:h-90">
          <div className="w-full lg:w-1/2 p-4 lg:p-16 flex flex-col justify-center">
            <div className="space-y-4">
              <h1 className="text-2xl md:text-2xl lg:text-4xl font-medium  text-zinc-900 dark:text-white leading-none">
                {categoryConfig.label}
              </h1>
              <div className="max-w-md">
                {seoContent[categorySlug]?.content || (
                  <p className="text-justify text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Explora nuestra selección exclusiva de{" "}
                    <strong>{categoryConfig.label}</strong> fabricados a medida.
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 h-70 lg:h-full relative">
            {heroImage && (
              <Image
                src={heroImage}
                fill
                priority
                className="object-cover"
                alt={categoryConfig.label}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            )}
          </div>
        </div>
      </section>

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

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
            {categoryConfig.subcategories?.slice(0, 8).map((sub) => (
              <Link
                key={sub.sub}
                href={sub.href}
                className="group flex flex-col items-center gap-2.5 p-2 rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 bg-[#FAF9F7]/60 dark:bg-zinc-900/40 hover:border-[#4A3728]/50 dark:hover:border-[#D4B896]/50 hover:shadow-sm transition-all duration-300"
              >
                <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-white dark:bg-zinc-900 relative">
                  <Image
                    src={sub.imageSrc}
                    fill
                    className="p-2 object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                    alt={sub.label}
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 180px"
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

      {(categorySlug === "cocina" || categorySlug === "closets") && (
        <RecentProjects categorySlug={categorySlug} />
      )}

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
              aria-label="Ver colección de productos"
            >
              <span className="hidden sm:inline">VER CATÁLOGO</span>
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

          <Suspense fallback={<div className="h-96 w-full animate-pulse bg-zinc-100 dark:bg-zinc-900 rounded-xl" />}>
            <SuspendedProductGrid queryKey={queryKey} />
          </Suspense>
        </div>
      </section>

      <ContactForm />
    </main>
  );
}
