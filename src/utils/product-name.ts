const MODEL_CODE_REGEX = /\bM\d{2,4}\b/gi;

const LOWERCASE_BASIC_COLORS = new Set([
  "blanco",
  "negro",
  "gris",
  "crema",
  "beige",
  "café",
  "cafe",
  "azul",
  "verde",
  "rojo",
  "amarillo",
  "rosado",
  "natural",
]);

const COLOR_CANONICAL_MAP: Record<string, string> = {
  wengue: "Wengué",
  "wengué": "Wengué",
  tivoli: "Tívoli",
  "tívoli": "Tívoli",
  conac: "Coñac",
  "coñac": "Coñac",
  "nogal paris": "Nogal París",
  "nogal parís": "Nogal París",
  fume: "Fumé",
  "fumé": "Fumé",
};

function stripAccents(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function normalizeColorLabel(raw?: string | null): string {
  if (!raw) return "";
  const cleaned = String(raw).trim().replace(/\s+/g, " ");
  if (!cleaned) return "";
  const key = cleaned.toLowerCase();
  const keyNoAccent = stripAccents(key);
  if (COLOR_CANONICAL_MAP[key]) return COLOR_CANONICAL_MAP[key];
  if (COLOR_CANONICAL_MAP[keyNoAccent]) return COLOR_CANONICAL_MAP[keyNoAccent];
  return cleaned
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function normalizeColorCompareKey(raw?: string | null): string {
  return stripAccents(normalizeColorLabel(raw)).toLowerCase().trim();
}

export function normalizeSizeLabel(raw?: string | null): string {
  if (!raw) return "";
  const cleaned = String(raw)
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[xX]/g, "×")
    .replace(/\s*×\s*/g, " × ");
  if (!cleaned) return "";
  // Normalize known typos like 1000 × 172 × 30 cm → 100 × 172 × 30 cm when unrealistic
  const fixedTypo = cleaned.replace(/^1000\s*×/, "100 ×");
  return fixedTypo.toLowerCase().replace(/^./, (c) => c.toUpperCase());
}

export function extractModelCode(value?: string | null): string | null {
  if (!value) return null;
  const match = value.match(/\bM\d{2,4}\b/i);
  return match ? match[0].toUpperCase() : null;
}

export function formatColorSuffix(color: string): string {
  const canonical = normalizeColorLabel(color);
  if (!canonical) return "";
  const parts = canonical.split(/\s+y\s+/i);
  return parts
    .map((part) => {
      const lower = part.trim().toLowerCase();
      if (LOWERCASE_BASIC_COLORS.has(lower)) return lower;
      return normalizeColorLabel(part);
    })
    .join(" y ");
}

export interface CommercialNameOptions {
  /** Optional variant/product finish to append if the name doesn't already end with a color */
  color?: string | null;
  /** Whether to append `color` when the raw name has no color suffix (default: false) */
  appendColorIfMissing?: boolean;
}

/**
 * Returns a clean, SEO-friendly commercial product name with internal model codes (e.g. M304, M131)
 * removed while keeping finish/color descriptors natural and avoiding duplicate color segments.
 *
 * Examples:
 * - "Modular auxiliar M304 - Blanco" -> "Modular auxiliar blanco"
 * - "Cama clásica M131 - Bellota" -> "Cama clásica Bellota"
 * - "Litera M220 - Blanco - Blanco" -> "Litera blanco"
 * - "Mueble de Tv M255 - Coñac" -> "Mueble de TV Coñac"
 */
export function getCommercialProductName(
  rawName?: string | null,
  options: CommercialNameOptions = {},
): string {
  if (!rawName) return "";

  const normalized = String(rawName).trim().replace(/\s+/g, " ");
  if (!normalized) return "";

  const segments = normalized
    .split(/\s*-\s*/)
    .map((seg) => seg.replace(MODEL_CODE_REGEX, "").replace(/\s+/g, " ").trim())
    .filter(Boolean);

  if (segments.length === 0) return normalized;

  const baseTitle = segments[0]
    .replace(/\bTv\b/g, "TV")
    .replace(/\btv\b/g, "TV")
    .replace(/^./, (c) => c.toUpperCase());

  // Deduplicate trailing color/finish segments (e.g., "Blanco - Blanco")
  const seen = new Set<string>();
  const finishSegments: string[] = [];
  for (const seg of segments.slice(1)) {
    const key = stripAccents(seg).toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      finishSegments.push(seg);
    }
  }

  let result = baseTitle;

  if (finishSegments.length > 0) {
    const formattedFinishes = finishSegments.map((seg) =>
      formatColorSuffix(seg),
    );
    const finishText =
      formattedFinishes.length === 1
        ? formattedFinishes[0]
        : formattedFinishes.join(" y ");
    if (
      !stripAccents(result).toLowerCase().includes(stripAccents(finishText).toLowerCase())
    ) {
      result = `${result} ${finishText}`;
    }
  } else if (options.appendColorIfMissing && options.color) {
    const suffix = formatColorSuffix(options.color);
    if (
      suffix &&
      !stripAccents(result).toLowerCase().includes(stripAccents(suffix).toLowerCase())
    ) {
      result = `${result} ${suffix}`;
    }
  }

  return result.replace(/\s+/g, " ").trim();
}
