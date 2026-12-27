import { useState, useMemo } from "react";
import { ProductWithRelations } from "@/types/product-service";
import {
  extractDrawerCount,
  extractProductHeightBuckets,
  extractProductNormalizedColors,
  extractProductNormalizedSizes,
  extractProductWidthBuckets,
  getFilterRule,
  HEIGHT_BUCKET_ORDER,
  WIDTH_BUCKET_ORDER,
  type DynamicFacetKey,
  type SubcategoryFilterRule,
} from "@/utils/filter-config";
import {
  getCategoryLabel,
  getSubcategoryLabel,
} from "@/utils/categories";
import {
  getDiscountedPrice,
} from "@/utils/product-variants";
import {
  normalizeColorCompareKey,
  normalizeColorLabel,
  normalizeSizeLabel,
} from "@/utils/product-name";

export type ArrayFilterKey =
  | "categories"
  | "subcategories"
  | "colors"
  | "sizes"
  | "widths"
  | "heights"
  | "drawers"
  | "styles"
  | "materials";

export interface FilterState {
  categories: string[];
  subcategories: string[];
  colors: string[];
  sizes: string[];
  widths: string[];
  heights: string[];
  drawers: string[];
  styles: string[];
  materials: string[];
  priceRange: [number, number];
}

export interface InitialFilters {
  categories?: string[];
  subcategories?: string[];
  colors?: string[];
  sizes?: string[];
  widths?: string[];
  heights?: string[];
  drawers?: string[];
  styles?: string[];
  materials?: string[];
  priceRange?: [number, number];
  sortBy?: string;
}

export interface FacetOption {
  value: string;
  label: string;
  count: number;
}

export interface AvailableFilterOptions {
  categories: FacetOption[];
  subcategories: FacetOption[];
  colors: string[];
  colorCounts: Record<string, number>;
  sizes: FacetOption[];
  widths: FacetOption[];
  heights: FacetOption[];
  drawers: FacetOption[];
  styles: FacetOption[];
  materials: FacetOption[];
  minPrice: number;
  maxPrice: number;
  rule: SubcategoryFilterRule;
}

interface ProcessedProduct {
  raw: ProductWithRelations;
  categorySlug: string;
  subcategorySlug: string;
  effectivePrice: number;
  colors: string[];
  colorKeys: string[];
  sizes: string[];
  widths: string[];
  heights: string[];
  drawers: string[];
  styles: string[];
  materials: string[];
  createdAtMs: number;
}

function getEffectivePrice(product: ProductWithRelations): number {
  const base = Number(product.price || 0);
  return getDiscountedPrice(base, product.discount);
}

function countByValue(
  items: ProcessedProduct[],
  getter: (p: ProcessedProduct) => string[],
  labeler: (val: string) => string = (val) => val,
  sortOrder?: string[],
): FacetOption[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    const unique = new Set(getter(item).filter(Boolean));
    for (const v of unique) {
      counts.set(v, (counts.get(v) || 0) + 1);
    }
  }

  const list = Array.from(counts.entries()).map(([value, count]) => ({
    value,
    label: labeler(value),
    count,
  }));

  if (sortOrder) {
    const orderIdx = new Map(sortOrder.map((v, i) => [v, i]));
    list.sort(
      (a, b) =>
        (orderIdx.get(a.value) ?? 999) - (orderIdx.get(b.value) ?? 999),
    );
  } else {
    list.sort((a, b) =>
      a.label.localeCompare(b.label, "es", {
        sensitivity: "base",
        numeric: true,
      }),
    );
  }

  return list;
}

export function useProductFilters(
  initialProducts: ProductWithRelations[],
  initialFilters?: InitialFilters,
  lockedContext?: { categorySlug?: string; subcategorySlug?: string },
) {
  const processedProducts = useMemo<ProcessedProduct[]>(() => {
    return initialProducts.map((p) => {
      const categorySlug = (p.category || "").trim().toLowerCase();
      const subcategorySlug = (p.subcategory || "").trim().toLowerCase();
      const colors = extractProductNormalizedColors(p);
      const colorKeys = colors.map((c) => normalizeColorCompareKey(c));
      const sizes = extractProductNormalizedSizes(p);
      const widths = extractProductWidthBuckets(p);
      const heights = extractProductHeightBuckets(p);
      const drawer = extractDrawerCount(p.description);
      const styles = Array.isArray(p.styles)
        ? Array.from(
            new Set(p.styles.map((s) => String(s).trim()).filter(Boolean)),
          )
        : [];
      const materials = Array.isArray(p.materials)
        ? Array.from(
            new Set(p.materials.map((m) => String(m).trim()).filter(Boolean)),
          )
        : [];

      return {
        raw: p,
        categorySlug,
        subcategorySlug,
        effectivePrice: getEffectivePrice(p),
        colors,
        colorKeys,
        sizes,
        widths,
        heights,
        drawers: drawer ? [drawer] : [],
        styles,
        materials,
        createdAtMs: p.createdAt ? new Date(p.createdAt).getTime() : 0,
      };
    });
  }, [initialProducts]);

  const defaultMaxPrice = useMemo(() => {
    if (processedProducts.length === 0) return 1500;
    const maxFound = Math.max(
      ...processedProducts.map((p) => p.effectivePrice || 0),
    );
    return Math.max(100, Math.ceil(maxFound / 50) * 50);
  }, [processedProducts]);

  const [filters, setFilters] = useState<FilterState>(() => ({
    categories: (initialFilters?.categories ?? []).map((c) =>
      c.trim().toLowerCase(),
    ),
    subcategories: (initialFilters?.subcategories ?? []).map((s) =>
      s.trim().toLowerCase(),
    ),
    colors: (initialFilters?.colors ?? [])
      .map((c) => normalizeColorLabel(c))
      .filter(Boolean),
    sizes: (initialFilters?.sizes ?? [])
      .map((s) => normalizeSizeLabel(s))
      .filter(Boolean),
    widths: initialFilters?.widths ?? [],
    heights: initialFilters?.heights ?? [],
    drawers: initialFilters?.drawers ?? [],
    styles: initialFilters?.styles ?? [],
    materials: initialFilters?.materials ?? [],
    priceRange: [
      Math.max(0, initialFilters?.priceRange?.[0] ?? 0),
      initialFilters?.priceRange?.[1] !== undefined &&
      initialFilters.priceRange[1] > 0
        ? Math.min(defaultMaxPrice, initialFilters.priceRange[1])
        : defaultMaxPrice,
    ],
  }));

  const [sortBy, setSortBy] = useState<string>(
    initialFilters?.sortBy || "recent",
  );

  const matchesFacet = (
    item: ProcessedProduct,
    state: FilterState,
    excludeKey?: ArrayFilterKey | "priceRange",
  ): boolean => {
    if (
      excludeKey !== "categories" &&
      state.categories.length > 0 &&
      !state.categories.includes(item.categorySlug)
    ) {
      return false;
    }

    if (
      excludeKey !== "subcategories" &&
      state.subcategories.length > 0 &&
      !state.subcategories.includes(item.subcategorySlug)
    ) {
      return false;
    }

    if (excludeKey !== "colors" && state.colors.length > 0) {
      const selectedKeys = state.colors.map((c) => normalizeColorCompareKey(c));
      if (!item.colorKeys.some((k) => selectedKeys.includes(k))) {
        return false;
      }
    }

    if (
      excludeKey !== "sizes" &&
      state.sizes.length > 0 &&
      !item.sizes.some((s) => state.sizes.includes(s))
    ) {
      return false;
    }

    if (
      excludeKey !== "widths" &&
      state.widths.length > 0 &&
      !item.widths.some((w) => state.widths.includes(w))
    ) {
      return false;
    }

    if (
      excludeKey !== "heights" &&
      state.heights.length > 0 &&
      !item.heights.some((h) => state.heights.includes(h))
    ) {
      return false;
    }

    if (
      excludeKey !== "drawers" &&
      state.drawers.length > 0 &&
      !item.drawers.some((d) => state.drawers.includes(d))
    ) {
      return false;
    }

    if (
      excludeKey !== "styles" &&
      state.styles.length > 0 &&
      !item.styles.some((s) => state.styles.includes(s))
    ) {
      return false;
    }

    if (
      excludeKey !== "materials" &&
      state.materials.length > 0 &&
      !item.materials.some((m) => state.materials.includes(m))
    ) {
      return false;
    }

    if (excludeKey !== "priceRange") {
      if (
        item.effectivePrice < state.priceRange[0] ||
        item.effectivePrice > state.priceRange[1]
      ) {
        return false;
      }
    }

    return true;
  };

  const rule = useMemo(
    () =>
      getFilterRule(filters.subcategories, lockedContext?.subcategorySlug),
    [filters.subcategories, lockedContext?.subcategorySlug],
  );

  const availableOptions = useMemo<AvailableFilterOptions>(() => {
    const categoryPool = processedProducts.filter((p) =>
      matchesFacet(p, filters, "categories"),
    );
    const categories = countByValue(
      categoryPool,
      (p) => (p.categorySlug ? [p.categorySlug] : []),
      (slug) => getCategoryLabel(slug),
    );

    const subcategoryPool = processedProducts.filter((p) =>
      matchesFacet(p, filters, "subcategories"),
    );
    const subcategories = countByValue(
      subcategoryPool,
      (p) => (p.subcategorySlug ? [p.subcategorySlug] : []),
      (slug) =>
        getSubcategoryLabel(
          filters.categories.length === 1
            ? filters.categories[0]
            : lockedContext?.categorySlug,
          slug,
        ),
    );

    // For attribute facets, scope to the current category/subcategory selection so options stay relevant
    const scopedByTaxonomy = processedProducts.filter(
      (p) =>
        (filters.categories.length === 0 ||
          filters.categories.includes(p.categorySlug)) &&
        (filters.subcategories.length === 0 ||
          filters.subcategories.includes(p.subcategorySlug)),
    );

    const colorCountsMap = new Map<string, number>();
    for (const item of scopedByTaxonomy) {
      const seenInItem = new Set<string>();
      for (const color of item.colors) {
        if (!seenInItem.has(color)) {
          seenInItem.add(color);
          colorCountsMap.set(color, (colorCountsMap.get(color) || 0) + 1);
        }
      }
    }
    const colors = Array.from(colorCountsMap.keys()).sort((a, b) =>
      a.localeCompare(b, "es", { sensitivity: "base" }),
    );
    const colorCounts = Object.fromEntries(colorCountsMap.entries());

    const gateFacet = (
      key: DynamicFacetKey,
      options: FacetOption[],
      selectedValues: string[],
    ): FacetOption[] => {
      const isEnabled = rule.enabledFacets.includes(key);
      if (!isEnabled && selectedValues.length === 0) return [];
      if (options.length < 2 && selectedValues.length === 0) return [];
      return options;
    };

    const sizes = gateFacet(
      "sizes",
      countByValue(scopedByTaxonomy, (p) => p.sizes),
      filters.sizes,
    );
    const widths = gateFacet(
      "widths",
      countByValue(
        scopedByTaxonomy,
        (p) => p.widths,
        (v) => v,
        WIDTH_BUCKET_ORDER,
      ),
      filters.widths,
    );
    const heights = gateFacet(
      "heights",
      countByValue(
        scopedByTaxonomy,
        (p) => p.heights,
        (v) => v,
        HEIGHT_BUCKET_ORDER,
      ),
      filters.heights,
    );
    const drawers = gateFacet(
      "drawers",
      countByValue(scopedByTaxonomy, (p) => p.drawers),
      filters.drawers,
    );
    const styles = gateFacet(
      "styles",
      countByValue(scopedByTaxonomy, (p) => p.styles),
      filters.styles,
    );
    const materials = gateFacet(
      "materials",
      countByValue(scopedByTaxonomy, (p) => p.materials),
      filters.materials,
    );

    return {
      categories,
      subcategories,
      colors,
      colorCounts,
      sizes,
      widths,
      heights,
      drawers,
      styles,
      materials,
      minPrice: 0,
      maxPrice: defaultMaxPrice,
      rule,
    };
  }, [processedProducts, filters, defaultMaxPrice, rule, lockedContext?.categorySlug]);

  const toggleFilter = (key: ArrayFilterKey, value: string) => {
    setFilters((prev) => {
      const current = prev[key];
      const isSelected = current.includes(value);
      const nextValues = isSelected
        ? current.filter((v) => v !== value)
        : [...current, value];

      // When changing category, drop subcategories that no longer exist in the chosen categories
      if (key === "categories" && prev.subcategories.length > 0) {
        const validSubs = new Set(
          processedProducts
            .filter(
              (p) =>
                nextValues.length === 0 || nextValues.includes(p.categorySlug),
            )
            .map((p) => p.subcategorySlug),
        );
        return {
          ...prev,
          categories: nextValues,
          subcategories: prev.subcategories.filter((s) => validSubs.has(s)),
        };
      }

      return {
        ...prev,
        [key]: nextValues,
      };
    });
  };

  const clearFilters = () =>
    setFilters({
      categories: [],
      subcategories: [],
      colors: [],
      sizes: [],
      widths: [],
      heights: [],
      drawers: [],
      styles: [],
      materials: [],
      priceRange: [0, defaultMaxPrice],
    });

  const filteredProducts = useMemo(() => {
    const result = processedProducts.filter((p) => matchesFacet(p, filters));

    if (sortBy === "price_asc") {
      result.sort((a, b) => a.effectivePrice - b.effectivePrice);
    } else if (sortBy === "price_desc") {
      result.sort((a, b) => b.effectivePrice - a.effectivePrice);
    } else {
      result.sort((a, b) => b.createdAtMs - a.createdAtMs);
    }

    return result.map((item) => item.raw);
  }, [processedProducts, filters, sortBy]);

  return {
    filters,
    setFilters,
    sortBy,
    setSortBy,
    toggleFilter,
    filteredProducts,
    clearFilters,
    availableOptions,
  };
}
