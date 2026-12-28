import type { ProductWithRelations } from "@/types/product-service";
import { COLOR_MAP, COLOR_TEXTURES } from "@/utils/filter-textures";
import { slugify } from "@/utils/slug_url";

export type ProductVariantItem = ProductWithRelations["variants"][number];

export interface ColorVariantOption {
  color: string;
  slug: string;
  variant: ProductVariantItem | null;
  primaryImage: string | null;
  secondaryImage: string | null;
  hasDedicatedImage: boolean;
  swatchImage: string | null;
  hex: string;
}

export interface DbColorItem {
  name?: string | null;
  hexCode?: string | null;
  imageUrl?: string | null;
}

export function normalizeColorKey(value?: string | null): string {
  return (value || "").trim().toLowerCase();
}

export function getDiscountedPrice(
  price: number,
  discount?: number | null,
): number {
  if (!discount || discount <= 0) return price;
  return price - (price * discount) / 100;
}

export function formatPriceEC(amount: number, withDecimals = true): string {
  return amount.toLocaleString("es-EC", {
    minimumFractionDigits: withDecimals ? 2 : 0,
    maximumFractionDigits: withDecimals ? 2 : 0,
  });
}

export function formatDateEC(
  date: Date | string,
  month: "short" | "long" = "long",
): string {
  return new Date(date).toLocaleDateString("es-EC", {
    day: "2-digit",
    month,
    year: "numeric",
    timeZone: "America/Guayaquil",
  });
}

export function buildProductPath(
  category?: string | null,
  subcategory?: string | null,
  name?: string | null,
  color?: string | null,
  slug?: string | null,
): string {
  const productSegment = slug?.trim() || slugify(name || "");
  const base =
    `/${slugify(category || "")}/${slugify(subcategory || "")}/${productSegment}`.replace(
      /\/+/g,
      "/",
    );
  const colorSlug = color ? slugify(color) : "";
  return colorSlug ? `${base}?color=${colorSlug}` : base;
}

function normalizeFuzzyColorKey(value?: string | null): string {
  return slugify(value || "").replace(/-/g, "");
}

export function resolveColorHex(
  colorName: string,
  dbColors: DbColorItem[] = [],
): string {
  const exactKey = normalizeColorKey(colorName);
  const fuzzyKey = normalizeFuzzyColorKey(colorName);

  const dbMatch = dbColors.find((c) => {
    const name = c.name || "";
    return (
      normalizeColorKey(name) === exactKey ||
      normalizeFuzzyColorKey(name) === fuzzyKey
    );
  });
  if (dbMatch?.hexCode) return dbMatch.hexCode;

  const mapKey =
    Object.keys(COLOR_MAP).find((k) => normalizeColorKey(k) === exactKey) ||
    Object.keys(COLOR_MAP).find(
      (k) => normalizeFuzzyColorKey(k) === fuzzyKey,
    );

  return mapKey ? COLOR_MAP[mapKey] : "#C8B8A6";
}

export function resolveColorTexture(
  colorName: string,
  dbColors: DbColorItem[] = [],
): string | null {
  const exactKey = normalizeColorKey(colorName);
  const fuzzyKey = normalizeFuzzyColorKey(colorName);

  const dbMatch = dbColors.find((c) => {
    const name = c.name || "";
    return (
      normalizeColorKey(name) === exactKey ||
      normalizeFuzzyColorKey(name) === fuzzyKey
    );
  });
  if (dbMatch?.imageUrl) return dbMatch.imageUrl;

  for (const brandPalette of Object.values(COLOR_TEXTURES)) {
    const matchKey =
      Object.keys(brandPalette).find(
        (k) => normalizeColorKey(k) === exactKey,
      ) ||
      Object.keys(brandPalette).find(
        (k) => normalizeFuzzyColorKey(k) === fuzzyKey,
      );

    if (matchKey) {
      return brandPalette[matchKey];
    }
  }

  return null;
}

export function getProductColorVariants(
  product: ProductWithRelations,
): ColorVariantOption[] {
  const orderedColors = new Map<string, string>();

  const registerColor = (rawColor?: string | null) => {
    const clean = (rawColor || "").trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (!orderedColors.has(key)) {
      orderedColors.set(key, clean);
    }
  };

  if (Array.isArray(product.variants)) {
    product.variants.forEach((v) => registerColor(v.color));
  }
  if (Array.isArray(product.colors)) {
    product.colors.forEach((c) => registerColor(c));
  }
  if (Array.isArray(product.images)) {
    product.images.forEach((img) => registerColor(img.color));
  }

  const images = Array.isArray(product.images) ? product.images : [];
  const variants = Array.isArray(product.variants) ? product.variants : [];
  const hasAnyColorTaggedImages = images.some(
    (img) => Boolean(img.color?.trim()) || Boolean(img.variantId),
  );

  return Array.from(orderedColors.entries()).map(([colorKey, colorLabel]) => {
    const colorSlug = slugify(colorLabel);
    const matchingVariants = variants.filter(
      (v) => normalizeColorKey(v.color) === colorKey,
    );
    const primaryVariant = matchingVariants[0] || variants[0] || null;
    const variantIds = new Set(matchingVariants.map((v) => v.id));

    const matchingImages = images.filter((img) => {
      if (img.variantId && variantIds.has(img.variantId)) return true;
      if (normalizeColorKey(img.color) === colorKey) return true;
      if (
        !img.color?.trim() &&
        colorSlug &&
        img.url.toLowerCase().includes(colorSlug)
      ) {
        return true;
      }
      return false;
    });

    const hasDedicatedImage = matchingImages.length > 0;
    const primaryImage =
      matchingImages[0]?.url || images[0]?.url || null;

    const secondaryImage =
      matchingImages.length > 1
        ? matchingImages[1].url
        : !hasAnyColorTaggedImages
          ? images[1]?.url || null
          : null;

    const swatchImage =
      (hasDedicatedImage ? matchingImages[0]?.url : null) ||
      resolveColorTexture(colorLabel);

    return {
      color: colorLabel,
      slug: colorSlug,
      variant: primaryVariant,
      primaryImage,
      secondaryImage,
      hasDedicatedImage,
      swatchImage,
      hex: resolveColorHex(colorLabel),
    };
  });
}
