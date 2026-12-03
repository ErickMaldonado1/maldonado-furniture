"use client";

import { useMemo } from "react";
import { SiblingProduct } from "@/app/(shop)/[category]/[subcategory]/[slug]/ProductDetailClient";
import { COLOR_MAP } from "@/utils/filter-textures";
import { FiChevronRight } from "react-icons/fi";

interface ProductVariantSelectorProps {
  variants: any[];
  selectedVariant: any;
  siblingProducts?: SiblingProduct[];
  selectedColor: string | null;
  selectedSize: string | null;
  selectedDimension: string | null;
  onOpenDrawer: (type: "color" | "size") => void;
  onSelectColor?: (color: string) => void;
  onSelectSize?: (size: string) => void;
  dbColors?: any[];
}

export function ProductVariantSelector({
  variants = [],
  selectedVariant,
  siblingProducts = [],
  selectedColor,
  selectedSize,
  onOpenDrawer,
  onSelectColor,
  onSelectSize,
  dbColors = [],
}: ProductVariantSelectorProps) {
  const colorOptions = useMemo(() => {
    const map = new Map<string, string>();
    variants.forEach((v) => {
      if (v.color) {
        const clean = v.color.trim();
        if (!map.has(clean.toLowerCase())) map.set(clean.toLowerCase(), clean);
      }
    });
    siblingProducts.forEach((s) => {
      if (s.colors?.[0]) {
        const clean = s.colors[0].trim();
        if (!map.has(clean.toLowerCase())) map.set(clean.toLowerCase(), clean);
      }
    });
    return Array.from(map.values());
  }, [variants, siblingProducts]);

  const sizeOptions = useMemo(() => {
    const set = new Set<string>();
    variants.forEach((v) => {
      if (v.sizeLabel) set.add(v.sizeLabel.trim());
    });
    return Array.from(set);
  }, [variants]);

  const activeColor =
    selectedColor ?? selectedVariant?.color ?? "Seleccione un color";
  const activeSize =
    selectedSize ?? selectedVariant?.sizeLabel ?? "Seleccione un tamaño";

  const resolveHex = (colorName: string) => {
    const lower = colorName.toLowerCase().trim();
    const dbMatch = dbColors.find(
      (c) => c.name?.toLowerCase().trim() === lower,
    );
    if (dbMatch?.hexCode) return dbMatch.hexCode;
    const mapKey = Object.keys(COLOR_MAP).find((k) => k.toLowerCase() === lower);
    return mapKey ? COLOR_MAP[mapKey] : "#C8B8A6";
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="p-3.5 sm:p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-semibold text-zinc-900 dark:text-white uppercase tracking-wider shrink-0">
              Color:
            </span>
            <span className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 capitalize truncate">
              {activeColor}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenDrawer("color")}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#4A3728] dark:text-[#D4B896] hover:underline shrink-0 cursor-pointer"
          >
            <span>Ver muestrario ({Math.max(colorOptions.length, 1)})</span>
            <FiChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {colorOptions.length > 0 && onSelectColor && (
          <div className="flex flex-wrap items-center gap-2">
            {colorOptions.slice(0, 8).map((color) => {
              const isSelected =
                activeColor.toLowerCase().trim() === color.toLowerCase().trim();
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => onSelectColor(color)}
                  title={color}
                  aria-label={`Seleccionar color ${color}`}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#4A3728] bg-[#4A3728]/8 text-zinc-950 font-semibold dark:border-[#D4B896] dark:bg-[#D4B896]/15 dark:text-white ring-1 ring-[#4A3728]/30"
                      : "border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-500"
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full ring-1 ring-black/15 dark:ring-white/20 shrink-0"
                    style={{ backgroundColor: resolveHex(color) }}
                  />
                  <span className="capitalize">{color}</span>
                </button>
              );
            })}
            {colorOptions.length > 8 && (
              <button
                type="button"
                onClick={() => onOpenDrawer("color")}
                className="px-2.5 py-1.5 rounded-full border border-dashed border-zinc-300 dark:border-zinc-700 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-zinc-900 dark:hover:border-white cursor-pointer"
              >
                +{colorOptions.length - 8} más
              </button>
            )}
          </div>
        )}
      </div>

      <div className="p-3.5 sm:p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-semibold text-zinc-900 dark:text-white uppercase tracking-wider shrink-0">
              Tamaño:
            </span>
            <span className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 truncate">
              {activeSize}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenDrawer("size")}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#4A3728] dark:text-[#D4B896] hover:underline shrink-0 cursor-pointer"
          >
            <span>Detalles ({Math.max(sizeOptions.length, 1)})</span>
            <FiChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {sizeOptions.length > 0 && onSelectSize && (
          <div className="flex flex-wrap items-center gap-2">
            {sizeOptions.map((size) => {
              const isSelected = activeSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => onSelectSize(size)}
                  aria-pressed={isSelected}
                  className={`px-3 py-1.5 rounded-lg border text-xs transition-all cursor-pointer ${
                    isSelected
                      ? "border-zinc-900 bg-zinc-900 text-white font-semibold dark:border-white dark:bg-white dark:text-zinc-950"
                      : "border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-500"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
