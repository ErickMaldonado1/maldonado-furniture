export const revalidate = 3600;
import { Metadata } from "next";
import { ProductService } from "@/features/products/product.service";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/app/(shop)/[category]/[subcategory]/[slug]/ProductDetailClient";
import { ProductWithRelations } from "@/types/product-service";
import { getCommercialProductName } from "@/utils/product-name";
import { getCategoryLabel, getSubcategoryLabel } from "@/utils/categories";
import prisma from "@/lib/prisma";

type Props = {
  params: Promise<{ slug: string; category: string; subcategory: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, category, subcategory } = await params;
  const product = await ProductService.getBySlug(slug);

  if (!product) {
    return {
      title: "Producto no encontrado | Muebles Maldonado",
    };
  }

  const cleanName = getCommercialProductName(product.name, {
    color: product.colors?.length === 1 ? product.colors[0] : null,
    appendColorIfMissing: product.colors?.length === 1,
  });
  const cleanCategory = getCategoryLabel(product.category || category);
  const cleanSubcategory = getSubcategoryLabel(
    product.category || category,
    product.subcategory || subcategory,
  );
  const canonicalCat = product.category || category;
  const canonicalSub = product.subcategory || subcategory;
  const canonicalSlug = product.slug || slug;
  const titleText = `${cleanName} | Muebles a Medida en Quito — Muebles Maldonado`;
  const rawDesc = product.description
    ? product.description.replace(/\s+/g, " ").trim().slice(0, 145)
    : cleanName;
  const descriptionText = `${rawDesc}. Cotiza tu ${cleanName} a medida en Quito y Valles. Melamina Pelikano RH en ${cleanCategory} y ${cleanSubcategory} con instalación.`;
  const canonicalUrl = `https://www.mueblesmaldonadoec.com/${canonicalCat}/${canonicalSub}/${canonicalSlug}`;

  return {
    title: titleText,
    description: descriptionText,
    keywords: [
      cleanName,
      `${cleanName} Quito`,
      `${cleanSubcategory} modernos Quito`,
      `${cleanCategory} a medida Ecuador`,
      "muebles de melamina Pelikano",
      "Muebles Maldonado",
    ].filter(Boolean),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: titleText,
      description: descriptionText,
      url: canonicalUrl,
      siteName: "Muebles Maldonado",
      locale: "es_EC",
      images: product.images[0] ? [{ url: product.images[0].url }] : [],
      type: "website",
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await ProductService.getBySlug(slug);

  if (!product) {
    return notFound();
  }

  const getDbColors = async () => {
    try {
      return await prisma.color.findMany();
    } catch {
      return [];
    }
  };

  const [relatedProducts, siblingProducts, dbColors] = await Promise.all([
    ProductService.getByCategory(product.category || ""),
    ProductService.getSiblingProducts(
      product.name,
      product.subcategory,
      product.id,
      product.sku,
      product.slug,
    ),
    getDbColors(),
  ]);

  const { category, subcategory } = await params;
  const canonicalCat = product.category || category;
  const canonicalSub = product.subcategory || subcategory;
  const canonicalSlug = product.slug || slug;
  const cleanName = getCommercialProductName(product.name, {
    color: product.colors?.length === 1 ? product.colors[0] : null,
    appendColorIfMissing: product.colors?.length === 1,
  });
  const cleanCategory = getCategoryLabel(canonicalCat);
  const cleanSubcategory = getSubcategoryLabel(canonicalCat, canonicalSub);
  const productUrl = `https://www.mueblesmaldonadoec.com/${canonicalCat}/${canonicalSub}/${canonicalSlug}`;

  const finalPrice = product.discount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: cleanName,
    image: product.images.map((img) => img.url),
    description: product.description || `${cleanName} - Muebles Maldonado`,
    sku: product.sku || "",
    brand: {
      "@type": "Brand",
      name: "Muebles Maldonado",
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "USD",
      price: finalPrice.toFixed(2),
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/PreOrder",
      seller: {
        "@type": "Organization",
        name: "Muebles Maldonado",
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
        name: cleanCategory,
        item: `https://www.mueblesmaldonadoec.com/${canonicalCat}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: cleanSubcategory,
        item: `https://www.mueblesmaldonadoec.com/${canonicalCat}/${canonicalSub}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: cleanName,
        item: productUrl,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] pt-20 md:pt-24 pb-12 md:pb-16 px-4 md:px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-350 mx-auto">
        <ProductDetailClient
          product={product as unknown as ProductWithRelations}
          relatedProducts={relatedProducts.filter((p) => p.id !== product.id)}
          siblingProducts={siblingProducts as unknown as ProductWithRelations[]}
          dbColors={dbColors}
        />
      </div>
    </div>
  );
}
