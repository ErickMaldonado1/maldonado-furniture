import type { ProductWithRelations } from "@/types/product-service";
import {
  normalizeColorCompareKey,
  normalizeColorLabel,
  normalizeSizeLabel,
} from "@/utils/product-name";

export type DynamicFacetKey =
  | "colors"
  | "sizes"
  | "widths"
  | "heights"
  | "drawers"
  | "styles"
  | "materials";

export interface SubcategoryFilterRule {
  enabledFacets: DynamicFacetKey[];
  sizeLabel?: string;
  widthLabel?: string;
  heightLabel?: string;
  drawerLabel?: string;
  styleLabel?: string;
}

const DEFAULT_RULE: SubcategoryFilterRule = {
  enabledFacets: ["colors", "styles", "materials"],
  styleLabel: "Estilo",
};

/**
 * Filter rules per subcategory slug, grounded strictly in attributes available in the catalog.
 * Note: Every enabled facet is additionally gated at runtime so it only appears when real products
 * provide at least 2 distinct options (no empty or invented filters).
 */
export const SUBCATEGORY_FILTER_RULES: Record<string, SubcategoryFilterRule> = {
  // Dormitorio
  "camas-lineales": {
    enabledFacets: ["styles", "sizes", "colors", "materials"],
    styleLabel: "Tipo / estilo",
    sizeLabel: "Tamaño de colchón",
  },
  "camas-juveniles": {
    enabledFacets: ["styles", "sizes", "colors", "materials"],
    styleLabel: "Tipo / estilo",
    sizeLabel: "Tamaño de colchón",
  },
  literas: {
    enabledFacets: ["sizes", "colors", "styles"],
    sizeLabel: "Tamaño",
    styleLabel: "Estilo",
  },
  veladores: {
    enabledFacets: ["colors", "drawers", "widths"],
    drawerLabel: "Cajones",
    widthLabel: "Ancho",
  },
  comodas: {
    enabledFacets: ["colors", "widths", "drawers"],
    widthLabel: "Ancho",
    drawerLabel: "Cajones",
  },

  // Sala
  "muebles-tv": {
    enabledFacets: ["colors", "widths", "heights"],
    widthLabel: "Ancho",
    heightLabel: "Alto",
  },
  aparadores: {
    enabledFacets: ["colors", "widths", "heights"],
    widthLabel: "Ancho",
    heightLabel: "Alto",
  },
  "mesas-de-centro": {
    enabledFacets: ["colors", "widths", "styles"],
    widthLabel: "Ancho",
    styleLabel: "Estilo",
  },
  recibidores: {
    enabledFacets: ["colors", "widths"],
    widthLabel: "Ancho",
  },
  "mesas-auxiliares": {
    enabledFacets: ["colors", "widths", "heights"],
    widthLabel: "Ancho",
    heightLabel: "Alto",
  },

  // Oficina
  escritorios: {
    enabledFacets: ["colors", "widths", "styles"],
    widthLabel: "Ancho",
    styleLabel: "Estilo",
  },
  libreros: {
    enabledFacets: ["colors", "widths", "heights"],
    widthLabel: "Ancho",
    heightLabel: "Altura",
  },
  archivadores: {
    enabledFacets: ["colors", "heights", "drawers", "widths"],
    heightLabel: "Altura",
    drawerLabel: "Cajones",
    widthLabel: "Ancho",
  },
};

export function getFilterRule(
  selectedSubcategories: string[] = [],
  lockedSubcategory?: string,
): SubcategoryFilterRule {
  const activeSubs = lockedSubcategory
    ? [lockedSubcategory]
    : selectedSubcategories;

  if (activeSubs.length === 1) {
    const key = activeSubs[0].toLowerCase().trim();
    return SUBCATEGORY_FILTER_RULES[key] || DEFAULT_RULE;
  }

  return DEFAULT_RULE;
}

export function getWidthBucket(widthCm: number): string | null {
  if (!Number.isFinite(widthCm) || widthCm <= 0 || widthCm > 450) return null;
  if (widthCm < 60) return "Menos de 60 cm";
  if (widthCm <= 100) return "60 a 100 cm";
  if (widthCm <= 140) return "101 a 140 cm";
  if (widthCm <= 180) return "141 a 180 cm";
  return "Más de 180 cm";
}

export function getHeightBucket(heightCm: number): string | null {
  if (!Number.isFinite(heightCm) || heightCm <= 0 || heightCm > 320) return null;
  if (heightCm < 70) return "Menos de 70 cm";
  if (heightCm <= 100) return "70 a 100 cm";
  if (heightCm <= 150) return "101 a 150 cm";
  return "Más de 150 cm";
}

export const WIDTH_BUCKET_ORDER = [
  "Menos de 60 cm",
  "60 a 100 cm",
  "101 a 140 cm",
  "141 a 180 cm",
  "Más de 180 cm",
];

export const HEIGHT_BUCKET_ORDER = [
  "Menos de 70 cm",
  "70 a 100 cm",
  "101 a 150 cm",
  "Más de 150 cm",
];

export function extractDrawerCount(description?: string | null): string | null {
  if (!description) return null;
  const match = description.match(/\b([1-9])\s*caj[oó]n(?:es)?\b/i);
  if (match) return `${match[1]} cajones`;
  const wordMap: Record<string, string> = {
    un: "1 cajón",
    dos: "2 cajones",
    tres: "3 cajones",
    cuatro: "4 cajones",
    cinco: "5 cajones",
    seis: "6 cajones",
    siete: "7 cajones",
    ocho: "8 cajones",
  };
  const wordMatch = description.match(
    /\b(un|dos|tres|cuatro|cinco|seis|siete|ocho)\s*caj[oó]n(?:es)?\b/i,
  );
  if (wordMatch) return wordMap[wordMatch[1].toLowerCase()] || null;
  return null;
}

export function extractProductNormalizedColors(
  product: ProductWithRelations,
): string[] {
  const seen = new Map<string, string>();
  const register = (raw?: string | null) => {
    const label = normalizeColorLabel(raw);
    if (!label) return;
    const key = normalizeColorCompareKey(label);
    if (key && !seen.has(key)) seen.set(key, label);
  };

  if (Array.isArray(product.colors)) {
    product.colors.forEach(register);
  }
  if (Array.isArray(product.variants)) {
    product.variants.forEach((v) => register(v.color));
  }

  return Array.from(seen.values());
}

const BED_SUBCATEGORIES = new Set(["camas-lineales", "camas-juveniles", "literas"]);

export function extractProductNormalizedSizes(
  product: ProductWithRelations,
): string[] {
  const sub = (product.subcategory || "").toLowerCase().trim();
  const isBed = BED_SUBCATEGORIES.has(sub);
  const seen = new Set<string>();

  for (const v of product.variants || []) {
    if (!v.sizeLabel) continue;
    const clean = normalizeSizeLabel(v.sizeLabel);
    if (!clean) continue;
    if (isBed) {
      // Only include meaningful mattress sizes on beds
      if (/plaza|twin|full|queen|king/i.test(clean)) {
        seen.add(clean);
      }
    } else if (!/^\d+\s*×/.test(clean) && !/cm$/i.test(clean)) {
      seen.add(clean);
    }
  }

  return Array.from(seen);
}

export function extractProductWidthBuckets(
  product: ProductWithRelations,
): string[] {
  const seen = new Set<string>();
  for (const v of product.variants || []) {
    if (v.dimensions?.width) {
      const bucket = getWidthBucket(v.dimensions.width);
      if (bucket) seen.add(bucket);
    }
  }
  return Array.from(seen);
}

export function extractProductHeightBuckets(
  product: ProductWithRelations,
): string[] {
  const seen = new Set<string>();
  for (const v of product.variants || []) {
    if (v.dimensions?.height) {
      const bucket = getHeightBucket(v.dimensions.height);
      if (bucket) seen.add(bucket);
    }
  }
  return Array.from(seen);
}
