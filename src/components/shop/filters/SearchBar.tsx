"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search } from "@/utils/icons/ui";
import { XMark } from "@/utils/icons/actions";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  buildProductPath,
  formatPriceEC,
  getDiscountedPrice,
} from "@/utils/product-variants";
import { getCommercialProductName } from "@/utils/product-name";

interface SearchBarProps {
  showSolidNavbar: boolean;
  onSearchResolved?: () => void;
}

interface SearchSuggestion {
  id: string;
  name: string;
  slug?: string | null;
  sku?: string | null;
  price: number;
  discount?: number | null;
  category?: string | null;
  subcategory?: string | null;
  colors?: string[];
  images?: Array<{ url: string }>;
}

const placeholders = [
  "Encuentra tu mueble ideal...",
  "Busca camas, muebles de tv, escritorios...",
  "Explora closets, cómodas y veladores...",
  "Renueva tu estudio o sala a medida...",
];

const SearchBar: React.FC<SearchBarProps> = ({
  showSolidNavbar,
  onSearchResolved,
}) => {
  const [query, setQuery] = useState("");
  const [currentPlaceholder, setCurrentPlaceholder] = useState(
    placeholders[0],
  );
  const [isFocused, setIsFocused] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (isFocused || query) return;

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;

    const type = () => {
      const fullText = placeholders[phraseIndex];

      if (isDeleting) {
        charIndex = Math.max(0, charIndex - 1);
        setCurrentPlaceholder(fullText.substring(0, charIndex));
      } else {
        charIndex = Math.min(fullText.length, charIndex + 1);
        setCurrentPlaceholder(fullText.substring(0, charIndex));
      }

      let typeSpeed = isDeleting ? 35 : 70;

      if (!isDeleting && charIndex === fullText.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % placeholders.length;
        typeSpeed = 450;
      }

      timeoutId = setTimeout(type, typeSpeed);
    };

    timeoutId = setTimeout(type, 300);
    return () => clearTimeout(timeoutId);
  }, [isFocused, query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setIsLoading(true);
        const res = await fetch(
          `/api/products?search=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal },
        );
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data)) {
          setSuggestions(data.slice(0, 5));
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setSuggestions([]);
        }
      } finally {
        setIsLoading(false);
      }
    }, 260);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      setIsOpen(false);
      router.push(`/productos?q=${encodeURIComponent(trimmed)}`);
      if (onSearchResolved) onSearchResolved();
    }
  };

  const handleClear = () => {
    setQuery("");
    setSuggestions([]);
    setIsLoading(false);
    setIsOpen(false);
  };

  const showDropdown = isOpen && query.trim().length >= 2;

  return (
    <div ref={containerRef} className="flex-1 max-w-xl relative">
      <form onSubmit={handleSearch} className="relative group">
        <label htmlFor="header-search-input" className="sr-only">
          Buscar productos
        </label>
        <Search
          aria-hidden="true"
          className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-all duration-300 pointer-events-none ${
            isLoading ? "scale-110 animate-pulse" : "group-focus-within:scale-110"
          } ${
            !showSolidNavbar
              ? "text-white/75 group-focus-within:text-white"
              : "text-zinc-600 dark:text-zinc-400 group-focus-within:text-[#4A3728] dark:group-focus-within:text-[#D4B896]"
          }`}
        />
        <input
          id="header-search-input"
          name="busqueda"
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-controls="header-search-results"
          autoComplete="off"
          value={query}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            if (val.trim().length < 2) {
              setSuggestions([]);
              setIsLoading(false);
            }
            setIsOpen(true);
          }}
          onFocus={() => {
            setIsFocused(true);
            setIsOpen(true);
          }}
          onBlur={() => setIsFocused(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setIsOpen(false);
            }
          }}
          placeholder={
            isFocused || query
              ? "Escribe el nombre del mueble..."
              : currentPlaceholder
          }
          aria-label="Buscar productos"
          aria-expanded={showDropdown}
          className={`w-full py-2 pl-11 pr-9 text-xs sm:text-sm font-normal rounded-full border transition-all duration-200 focus:outline-none ${
            !showSolidNavbar
              ? "bg-white/10 border-white/25 text-white placeholder:text-white/80 focus:border-white focus:bg-white/15 focus:ring-2 focus:ring-white/20"
              : "bg-zinc-100/90 dark:bg-zinc-900/90 border-zinc-200/80 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:border-[#4A3728] dark:focus:border-[#D4B896] focus:bg-white dark:focus:bg-[#141414] focus:ring-2 focus:ring-[#4A3728]/15 dark:focus:ring-[#D4B896]/20"
          }`}
        />

        {query.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Limpiar búsqueda"
            className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full transition-colors cursor-pointer ${
              !showSolidNavbar
                ? "text-white/75 hover:text-white hover:bg-white/15"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-zinc-800"
            }`}
          >
            <XMark className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </form>

      {showDropdown && (
        <div
          id="header-search-results"
          role="listbox"
          className="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-[#141414] border border-zinc-200/90 dark:border-zinc-800 shadow-xl overflow-hidden z-[60]"
        >
          {isLoading ? (
            <div className="px-4 py-3 text-xs text-zinc-500 dark:text-zinc-400">
              Buscando en el catálogo...
            </div>
          ) : suggestions.length > 0 ? (
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
              {suggestions.map((item) => {
                const href = buildProductPath(
                  item.category,
                  item.subcategory,
                  item.name,
                  undefined,
                  item.slug,
                );
                const cleanTitle = getCommercialProductName(item.name, {
                  color: item.colors?.length === 1 ? item.colors[0] : null,
                  appendColorIfMissing: item.colors?.length === 1,
                });
                const finalPrice = getDiscountedPrice(
                  item.price,
                  item.discount,
                );

                return (
                  <Link
                    key={item.id}
                    href={href}
                    onClick={() => {
                      setIsOpen(false);
                      if (onSearchResolved) onSearchResolved();
                    }}
                    className="flex items-center gap-3 px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                  >
                    <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-800 shrink-0">
                      {item.images?.[0]?.url && (
                        <Image
                          src={item.images[0].url}
                          alt={cleanTitle}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {cleanTitle}
                      </p>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 capitalize truncate">
                        {item.subcategory?.replace(/-/g, " ") ||
                          item.category ||
                          "Catálogo"}
                      </p>
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-[#4A3728] dark:text-[#D4B896] tabular-nums shrink-0">
                      ${formatPriceEC(finalPrice)}
                    </span>
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={handleSearch}
                className="w-full px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-[#4A3728] dark:text-[#D4B896] bg-[#FAF9F7] dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                Ver todos los resultados para &ldquo;{query.trim()}&rdquo; →
              </button>
            </div>
          ) : (
            <div className="px-4 py-3 text-xs text-zinc-500 dark:text-zinc-400">
              No encontramos coincidencias rápidas para &ldquo;{query.trim()}
              &rdquo;.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
