import prisma from "@/lib/prisma";
import { slugify } from "@/utils/slug_url";
import { getCommercialProductName } from "@/utils/product-name";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function escapeXml(unsafe: string): string {
  if (!unsafe) return "";
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function cleanDescription(rawText: string): string {
  if (!rawText) return "";
  return rawText
    .replace(/<[^>]*>/g, " ") 
    .replace(/\s+/g, " ")     
    .trim();
}

function toAbsoluteUrl(url: string, baseUrl: string): string {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const cleanUrl = url.startsWith("/") ? url : `/${url}`;
  return `${cleanBase}${cleanUrl}`;
}

export async function GET() {
  const baseUrl = (
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXTAUTH_URL ||
    "https://www.mueblesmaldonadoec.com"
  ).replace(/\/+$/, "");

  try {
    const products = await prisma.product.findMany({
      where: {
        isActive: true,
      },
      include: {
        images: true,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    const itemsXml: string[] = [];

    for (const product of products) {
      const rawPrice = Number(product.price);
      if (isNaN(rawPrice) || rawPrice <= 0) {
        continue; 
      }

      
      const primaryImage = product.images?.[0]?.url;
      if (!primaryImage || typeof primaryImage !== "string" || primaryImage.trim() === "") {
        continue; 
      }
      const absoluteImageUrl = toAbsoluteUrl(primaryImage.trim(), baseUrl);

      const id = (product.sku && product.sku.trim() !== "") ? product.sku.trim() : product.id;

      const rawTitle = (
        getCommercialProductName(product.name, {
          color: product.colors?.length === 1 ? product.colors[0] : null,
          appendColorIfMissing: product.colors?.length === 1,
        }) ||
        product.name ||
        "Producto Muebles Maldonado"
      ).trim();
      const title = rawTitle.slice(0, 150);

      const rawDesc = cleanDescription(product.description || rawTitle);
      const description = (rawDesc || title).slice(0, 5000);

      const catSlug = product.category ? slugify(product.category) : "muebles";
      const subSlug = product.subcategory ? slugify(product.subcategory) : "general";
      const prodSlug = product.slug?.trim() || slugify(product.name);
      const productUrl = `${baseUrl}/${catSlug}/${subSlug}/${prodSlug}`;

      const availability = product.isActive ? "in stock" : "out of stock";
      const condition = "new";

     
      const formattedPrice = `${rawPrice.toFixed(2)} USD`;

      
      let salePriceTag = "";
      if (product.discount && product.discount > 0 && product.discount < 100) {
        const discountedPrice = rawPrice - (rawPrice * product.discount) / 100;
        if (discountedPrice > 0) {
          salePriceTag = `\n      <g:sale_price>${discountedPrice.toFixed(2)} USD</g:sale_price>`;
        }
      }

      const productTypeParts = [product.category, product.subcategory].filter(Boolean);
      const productTypeTag = productTypeParts.length > 0
        ? `\n      <g:product_type>${escapeXml(productTypeParts.join(" > "))}</g:product_type>`
        : "";

      itemsXml.push(`    <item>
      <g:id>${escapeXml(id)}</g:id>
      <g:title>${escapeXml(title)}</g:title>
      <g:description>${escapeXml(description)}</g:description>
      <g:link>${escapeXml(productUrl)}</g:link>
      <g:image_link>${escapeXml(absoluteImageUrl)}</g:image_link>
      <g:brand>Muebles Maldonado</g:brand>
      <g:condition>${condition}</g:condition>
      <g:availability>${availability}</g:availability>
      <g:price>${formattedPrice}</g:price>${salePriceTag}${productTypeTag}
    </item>`);
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>Muebles Maldonado - Catálogo de Productos</title>
    <link>${escapeXml(baseUrl)}</link>
    <description>Catálogo de productos oficial de Muebles Maldonado para Meta Commerce Manager y WhatsApp Business</description>
${itemsXml.join("\n")}
  </channel>
</rss>`;

    return new Response(xml, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "no-cache, no-store, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
    });
  } catch (error: unknown) {
    console.error("Error al generar el feed XML para Meta:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Ocurrió un error al generar el feed de productos";

    const errorXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>Error</title>
    <description>${escapeXml(message)}</description>
  </channel>
</rss>`;

    return new Response(errorXml, {
      status: 500,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    });
  }
}
