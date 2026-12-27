"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ViewColumns,
  AdjustmentsHorizontal,
  XMark,
} from "@/utils/icons/actions";
import { MagnifyingGlass, Squares2X2 } from "@/utils/icons/social";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { FilterGroup } from "@/components/shop/filters/group/FilterGroup";
import {
  useProductFilters,
  type ArrayFilterKey,
  type InitialFilters,
} from "@/hooks/useProductFilters";
import ProductCard from "@/components/shop/product/ProductCard";
import { ProductWithRelations } from "@/types/product-service";
import { getCategoryLabel, getSubcategoryLabel } from "@/utils/categories";

const PAGE_SIZE = 16;

interface ProductListingClientProps {
  initialProducts: ProductWithRelations[];
  hideCategoryFilter?: boolean;
  hideSubcategoryFilter?: boolean;
  initialFilters?: InitialFilters;
  initialPage?: number;
  lockedCategorySlug?: string;
  lockedSubcategorySlug?: string;
}

export default function ProductListingClient({
  initialProducts = [],
  hideCategoryFilter = false,
  hideSubcategoryFilter = false,
  initialFilters,
  initialPage = 1,
  lockedCategorySlug,
  lockedSubcategorySlug,
}: ProductListingClientProps) {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [isDesktopFiltersOpen, setIsDesktopFiltersOpen] = useState(true);
  const [gridCols, setGridCols] = useState(4);
  const [currentPage, setCurrentPage] = useState(Math.max(1, initialPage));

  const {
    filters,
    setFilters,
    sortBy,
    setSortBy,
    toggleFilter,
    filteredProducts,
    clearFilters,
    availableOptions,
  } = useProductFilters(initialProducts, initialFilters, {
    categorySlug: lockedCategorySlug,
    subcategorySlug: lockedSubcategorySlug,
  });

  const cleanedOptions = useMemo(
    () => ({
      ...availableOptions,
      categories: hideCategoryFilter ? [] : availableOptions.categories,
      subcategories: hideSubcategoryFilter
        ? []
        : availableOptions.subcategories,
    }),
    [availableOptions, hideCategoryFilter, hideSubcategoryFilter],
  );

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, safePage]);

  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const handleToggleFilter = (key: ArrayFilterKey, value: string) => {
    setCurrentPage(1);
    toggleFilter(key, value);
  };

  const handleClearFilters = () => {
    setCurrentPage(1);
    clearFilters();
  };

  const handleSetFilters: typeof setFilters = (updater) => {
    setCurrentPage(1);
    setFilters(updater);
  };

  const handleSortChange = (nextSort: string) => {
    setCurrentPage(1);
    setSortBy(nextSort);
  };

  const handlePageChange = (page: number) => {
    const target = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(target);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    const syncList = (paramName: string, values: string[]) => {
      if (values.length > 0) params.set(paramName, values.join(","));
      else params.delete(paramName);
    };

    if (!hideCategoryFilter) syncList("category", filters.categories);
    if (!hideSubcategoryFilter) syncList("subcategory", filters.subcategories);
    syncList("colors", filters.colors);
    syncList("size", filters.sizes);
    syncList("width", filters.widths);
    syncList("height", filters.heights);
    syncList("drawers", filters.drawers);
    syncList("styles", filters.styles);
    syncList("materials", filters.materials);

    if (filters.priceRange[0] > 0) {
      params.set("minPrice", String(filters.priceRange[0]));
    } else {
      params.delete("minPrice");
    }

    if (filters.priceRange[1] < availableOptions.maxPrice) {
      params.set("maxPrice", String(filters.priceRange[1]));
    } else {
      params.delete("maxPrice");
    }

    if (sortBy && sortBy !== "recent") {
      params.set("sort", sortBy);
    } else {
      params.delete("sort");
    }

    if (safePage > 1) {
      params.set("page", String(safePage));
    } else {
      params.delete("page");
    }

    const nextQuery = params.toString();
    if (nextQuery !== searchParams.toString()) {
      router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, {
        scroll: false,
      });
    }
  }, [
    filters,
    sortBy,
    safePage,
    pathname,
    router,
    searchParams,
    availableOptions.maxPrice,
    hideCategoryFilter,
    hideSubcategoryFilter,
  ]);

  const activeChips = useMemo(() => {
    const chips: Array<{
      id: string;
      label: string;
      onRemove: () => void;
    }> = [];

    if (!hideCategoryFilter) {
      filters.categories.forEach((val) =>
        chips.push({
          id: `cat-${val}`,
          label: getCategoryLabel(val),
          onRemove: () => handleToggleFilter("categories", val),
        }),
      );
    }
    if (!hideSubcategoryFilter) {
      filters.subcategories.forEach((val) =>
        chips.push({
          id: `sub-${val}`,
          label: getSubcategoryLabel(
            filters.categories.length === 1 ? filters.categories[0] : lockedCategorySlug,
            val,
          ),
          onRemove: () => handleToggleFilter("subcategories", val),
        }),
      );
    }
    filters.sizes.forEach((val) =>
      chips.push({
        id: `size-${val}`,
        label: val,
        onRemove: () => handleToggleFilter("sizes", val),
      }),
    );
    filters.widths.forEach((val) =>
      chips.push({
        id: `width-${val}`,
        label: `Ancho: ${val}`,
        onRemove: () => handleToggleFilter("widths", val),
      }),
    );
    filters.heights.forEach((val) =>
      chips.push({
        id: `height-${val}`,
        label: `Alto: ${val}`,
        onRemove: () => handleToggleFilter("heights", val),
      }),
    );
    filters.drawers.forEach((val) =>
      chips.push({
        id: `drawers-${val}`,
        label: val,
        onRemove: () => handleToggleFilter("drawers", val),
      }),
    );
    filters.colors.forEach((val) =>
      chips.push({
        id: `col-${val}`,
        label: `Color: ${val}`,
        onRemove: () => handleToggleFilter("colors", val),
      }),
    );
    filters.styles.forEach((val) =>
      chips.push({
        id: `sty-${val}`,
        label: val,
        onRemove: () => handleToggleFilter("styles", val),
      }),
    );
    filters.materials.forEach((val) =>
      chips.push({
        id: `mat-${val}`,
        label: val,
        onRemove: () => handleToggleFilter("materials", val),
      }),
    );
    if (filters.priceRange[0] > 0) {
      chips.push({
        id: "min-price",
        label: `Desde $${filters.priceRange[0].toLocaleString("es-EC")}`,
        onRemove: () =>
          handleSetFilters((prev) => ({
            ...prev,
            priceRange: [0, prev.priceRange[1]],
          })),
      });
    }
    if (filters.priceRange[1] < availableOptions.maxPrice) {
      chips.push({
        id: "max-price",
        label: `Hasta $${filters.priceRange[1].toLocaleString("es-EC")}`,
        onRemove: () =>
          handleSetFilters((prev) => ({
            ...prev,
            priceRange: [prev.priceRange[0], availableOptions.maxPrice],
          })),
      });
    }

    return chips;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    filters,
    availableOptions.maxPrice,
    hideCategoryFilter,
    hideSubcategoryFilter,
    lockedCategorySlug,
  ]);

  useEffect(() => {
    document.body.style.overflow = isMobileFiltersOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileFiltersOpen]);

  const startItem = filteredProducts.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(filteredProducts.length, safePage * PAGE_SIZE);

  return (
    <div className="relative min-h-screen">
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-6">
        <AnimatePresence initial={false}>
          {isDesktopFiltersOpen && (
            <motion.aside
              key="desktop-filters"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 272, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block shrink-0 overflow-hidden"
            >
              <div className="sticky top-28 pt-1 w-[272px] max-h-[calc(100vh-8rem)] overflow-y-auto pr-3 custom-scrollbar">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-100 dark:border-zinc-900">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-white flex items-center gap-2">
                    <AdjustmentsHorizontal width={16} height={16} />
                    Filtros
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsDesktopFiltersOpen(false)}
                    aria-label="Ocultar filtros"
                    title="Ocultar panel de filtros"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white px-2 py-1 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
                  >
                    <span>Ocultar</span>
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <FilterGroup
                  options={cleanedOptions}
                  filters={filters}
                  toggleFilter={handleToggleFilter}
                  clearFilters={handleClearFilters}
                  setFilters={handleSetFilters}
                />
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-5 border-b border-zinc-100 dark:border-zinc-900 pb-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsDesktopFiltersOpen((prev) => !prev)}
                aria-expanded={isDesktopFiltersOpen}
                aria-label={isDesktopFiltersOpen ? "Ocultar filtros" : "Mostrar filtros"}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-200 hover:border-[#4A3728] dark:hover:border-[#D4B896] transition-colors cursor-pointer"
              >
                <AdjustmentsHorizontal width={15} height={15} />
                <span>
                  {isDesktopFiltersOpen ? "Ocultar filtros" : "Mostrar filtros"}
                  {!isDesktopFiltersOpen && activeChips.length > 0
                    ? ` (${activeChips.length})`
                    : ""}
                </span>
                {isDesktopFiltersOpen ? (
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              <div className="hidden md:flex items-center gap-1 bg-zinc-50 dark:bg-zinc-900/50 p-1 rounded-full">
                <button
                  type="button"
                  onClick={() => setGridCols(3)}
                  aria-label="Ver 3 columnas"
                  aria-pressed={gridCols === 3}
                  className={`p-1.5 rounded-full transition-all cursor-pointer ${
                    gridCols === 3
                      ? "bg-white dark:bg-zinc-800 shadow-sm text-zinc-900 dark:text-white"
                      : "text-zinc-400 hover:text-zinc-600"
                  }`}
                >
                  <Squares2X2 width={18} height={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setGridCols(4)}
                  aria-label="Ver 4 columnas"
                  aria-pressed={gridCols === 4}
                  className={`p-1.5 rounded-full transition-all cursor-pointer ${
                    gridCols === 4
                      ? "bg-white dark:bg-zinc-800 shadow-sm text-zinc-900 dark:text-white"
                      : "text-zinc-400 hover:text-zinc-600"
                  }`}
                >
                  <ViewColumns width={18} height={18} />
                </button>
              </div>
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 tabular-nums">
                {totalPages > 1
                  ? `${startItem}-${endItem} de ${filteredProducts.length} productos`
                  : `${filteredProducts.length} ${filteredProducts.length === 1 ? "producto" : "productos"}`}
              </span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <label htmlFor="sort-by-select" className="sr-only">
                Ordenar catálogo de productos
              </label>
              <select
                id="sort-by-select"
                name="sortBy"
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                aria-label="Ordenar productos"
                className="bg-transparent border-none text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 cursor-pointer focus:ring-0 focus-visible:ring-1 focus-visible:ring-[#4A3728]"
              >
                <option value="recent">Novedades</option>
                <option value="price_asc">Precio: más bajo</option>
                <option value="price_desc">Precio: más alto</option>
              </select>

              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg active:scale-95 transition-transform cursor-pointer"
              >
                <AdjustmentsHorizontal width={18} height={18} />
                <span>
                  Filtros
                  {activeChips.length > 0 ? ` (${activeChips.length})` : ""}
                </span>
              </button>
            </div>
          </div>

          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-5">
              {activeChips.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-[#4A3728] cursor-pointer"
                >
                  <span>{chip.label}</span>
                  <XMark className="w-3 h-3" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-xs font-semibold text-[#4A3728] dark:text-[#D4B896] hover:underline px-2 py-1 cursor-pointer"
              >
                Limpiar todo
              </button>
            </div>
          )}

          <AnimatePresence mode="wait">
            {paginatedProducts.length > 0 ? (
              <motion.div
                key={`grid-${safePage}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                layout
                className={`grid gap-2.5 sm:gap-4 lg:gap-5 ${
                  gridCols === 3
                    ? "grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
                }`}
              >
                <AnimatePresence mode="popLayout">
                  {paginatedProducts.map((product, i) => (
                    <ProductCard
                      key={product.id || i}
                      product={product}
                      index={i}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-20 h-20 bg-zinc-50 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-6">
                  <MagnifyingGlass className="w-10 h-10 text-zinc-300 dark:text-zinc-700" />
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                  Sin coincidencias
                </h3>
                <p className="text-zinc-500 mt-2 max-w-xs mx-auto text-sm">
                  No hay productos que coincidan con los filtros seleccionados.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-8 px-8 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold uppercase tracking-wider rounded-full hover:opacity-90 transition-all active:scale-95 shadow-lg cursor-pointer"
                >
                  Limpiar filtros
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {totalPages > 1 && (
            <nav
              aria-label="Paginación de productos"
              className="mt-10 flex items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => handlePageChange(safePage - 1)}
                disabled={safePage <= 1}
                className="px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#4A3728] cursor-pointer"
              >
                Anterior
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    aria-current={page === safePage ? "page" : undefined}
                    onClick={() => handlePageChange(page)}
                    className={`w-9 h-9 rounded-full text-xs font-semibold tabular-nums transition-all cursor-pointer ${
                      page === safePage
                        ? "bg-[#4A3728] text-white dark:bg-[#D4B896] dark:text-zinc-950"
                        : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-[#4A3728]"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}
              <button
                type="button"
                onClick={() => handlePageChange(safePage + 1)}
                disabled={safePage >= totalPages}
                className="px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#4A3728] cursor-pointer"
              >
                Siguiente
              </button>
            </nav>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isMobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-100 lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed inset-y-0 right-0 w-full max-w-85 bg-white dark:bg-[#0A0A0A] z-101 flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.3)] border-l border-zinc-100 dark:border-zinc-900"
            >
              <div className="px-4 py-4 flex justify-between items-center border-b border-zinc-100 dark:border-zinc-900">
                <span className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
                  Filtros
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileFiltersOpen(false)}
                  aria-label="Cerrar filtros"
                  className="p-1 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-2xl transition-all active:scale-95 border border-zinc-100 dark:border-zinc-800 cursor-pointer"
                >
                  <XMark width={20} height={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar">
                <FilterGroup
                  options={cleanedOptions}
                  filters={filters}
                  toggleFilter={handleToggleFilter}
                  clearFilters={handleClearFilters}
                  setFilters={handleSetFilters}
                />
              </div>

              <div className="p-4 border-t border-zinc-100 dark:border-zinc-900 bg-white dark:bg-[#0A0A0A]">
                <button
                  type="button"
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="w-full py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-2xl font-semibold uppercase tracking-wider text-xs shadow-xl active:scale-[0.96] transition-all hover:bg-zinc-800 dark:hover:bg-white cursor-pointer"
                >
                  Mostrar {filteredProducts.length} productos
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
