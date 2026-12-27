"use client";

import { useState, useMemo } from "react";
import { COLOR_MAP, COLOR_TEXTURES } from "@/utils/filter-textures";
import { ChevronDown, ChevronUp } from "@/utils/icons/navigation";
import { normalizeColorCompareKey } from "@/utils/product-name";

interface ColorFilterProps {
  colors: string[];
  selectedColors: string[];
  onToggle: (color: string) => void;
}

export const ColorFilter = ({
  colors,
  selectedColors,
  onToggle,
}: ColorFilterProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const textureMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const brand in COLOR_TEXTURES) {
      Object.entries(COLOR_TEXTURES[brand]).forEach(([key, value]) => {
        map[normalizeColorCompareKey(key)] = value;
      });
    }
    return map;
  }, []);

  if (colors.length === 0) return null;

  const INITIAL_COUNT = 9;
  const displayedColors = isExpanded ? colors : colors.slice(0, INITIAL_COUNT);
  const hasMore = colors.length > INITIAL_COUNT;

  return (
    <div className="flex flex-col w-full">
      <div className="grid grid-cols-3 gap-x-2.5 gap-y-4 mt-2 items-start">
        {displayedColors.map((color) => {
          const lowerColor = color.toLowerCase().trim();
          const compareKey = normalizeColorCompareKey(color);
          const isSelected = selectedColors.includes(color);

          const texture = textureMap[compareKey] || null;

          const hexKey = Object.keys(COLOR_MAP).find(
            (k) => normalizeColorCompareKey(k) === compareKey,
          );
          const hexColor = hexKey ? COLOR_MAP[hexKey] : "#E4E4E7";

          return (
            <button
              key={color}
              type="button"
              onClick={() => onToggle(color)}
              aria-pressed={isSelected}
              title={color}
              className="group flex flex-col items-center w-full min-w-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728] rounded-xl py-1 transition-colors"
            >
              <div
                className={`
                  relative w-12 h-12 sm:w-12 sm:h-12 rounded-full border transition-all duration-200
                  flex items-center justify-center overflow-hidden shrink-0
                  ${
                    isSelected
                      ? "border-[#4A3728] dark:border-[#D4B896] ring-2 ring-[#4A3728]/45 dark:ring-[#D4B896]/50 ring-offset-2 ring-offset-white dark:ring-offset-[#050505] scale-[1.04]"
                      : "border-zinc-200 dark:border-zinc-700 group-hover:border-[#4A3728]/60 dark:group-hover:border-[#D4B896]/60 group-hover:scale-[1.03]"
                  }
                `}
                style={{
                  backgroundColor: hexColor,
                  backgroundImage: texture ? `url(${texture})` : "none",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {isSelected && (
                  <div className="absolute inset-0 bg-black/15 flex items-center justify-center">
                    <span
                      className={`w-2 h-2 rounded-full shadow-xs ${
                        ["blanco", "crema", "beige", "white", "alba"].includes(
                          lowerColor,
                        )
                          ? "bg-zinc-900"
                          : "bg-white"
                      }`}
                    />
                  </div>
                )}
              </div>

              <span
                className={`
                  mt-1.5 w-full text-center text-[11px] leading-tight line-clamp-2 break-words px-0.5
                  ${
                    isSelected
                      ? "text-[#4A3728] dark:text-[#D4B896] font-semibold"
                      : "text-zinc-600 dark:text-zinc-400 font-medium group-hover:text-zinc-900 dark:group-hover:text-white"
                  }
                `}
              >
                {color}
              </span>
            </button>
          );
        })}
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="group flex items-center justify-center gap-1.5 py-3 mt-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-all cursor-pointer"
        >
          <span className="border-b border-transparent group-hover:border-zinc-900 dark:group-hover:border-zinc-100 transition-all">
            {isExpanded
              ? "Ver menos"
              : `Ver más (${colors.length - INITIAL_COUNT})`}
          </span>
          {isExpanded ? (
            <ChevronUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
          )}
        </button>
      )}
    </div>
  );
};
