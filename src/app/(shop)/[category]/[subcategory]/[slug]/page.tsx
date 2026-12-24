export const revalidate = 3600;
import { Metadata } from "next";
import { ProductService } from "@/features/products/product.service";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/app/(shop)/[category]/[subcategory]/[slug]/ProductDetailClient";
import { ProductWithRelations } from "@/types/product-service";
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

  const cleanCategory = product.category
    ? product.category.replace(/-/g, " ")
    : "";
  const cleanSubcategory = product.subcategory
    ? product.subcategory.replace(/-/g, " ")
    : "";
  const titleText = `${product.name} | Muebles a Medida en Quito — Muebles Maldonado`;
  const descriptionText = `${product.description ? product.description.slice(0, 145) : product.name}. Cotiza tu ${product.name} a medida en Quito y Valles. Melamina Pelikano RH en ${cleanCategory} y ${cleanSubcategory} con instalación.`;
  const canonicalUrl = `https://www.mueblesmaldonadoec.com/${category}/${subcategory}/${slug}`;

  return {
    title: titleText,
    description: descriptionText,
    keywords: [
      product.name,
      `${product.name} Quito`,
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
    ),
    getDbColors(),
  ]);

  const { category, subcategory } = await params;

  const finalPrice = product.discount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((img) => img.url),
    description: product.description || `${product.name} - Muebles Maldonado`,
    sku: product.sku || "",
    brand: {
      "@type": "Brand",
      name: "Muebles Maldonado",
    },
    offers: {
      "@type": "Offer",
      url: `https://www.mueblesmaldonadoec.com/${category}/${subcategory}/${slug}`,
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
        name: product.category || category,
        item: `https://www.mueblesmaldonadoec.com/${category}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.subcategory || subcategory,
        item: `https://www.mueblesmaldonadoec.com/${category}/${subcategory}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.name,
        item: `https://www.mueblesmaldonadoec.com/${category}/${subcategory}/${slug}`,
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
