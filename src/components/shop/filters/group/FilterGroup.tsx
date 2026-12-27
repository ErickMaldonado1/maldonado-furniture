import type { Dispatch, SetStateAction } from "react";
import { Trash } from "@/utils/icons/actions";
import { FiCheck } from "react-icons/fi";
import { FilterSection } from "./FilterSection";
import { ColorFilter } from "./ColorFilter";
import type {
  ArrayFilterKey,
  AvailableFilterOptions,
  FacetOption,
  FilterState,
} from "@/hooks/useProductFilters";

interface FilterGroupProps {
  options: AvailableFilterOptions;
  filters: FilterState;
  toggleFilter: (key: ArrayFilterKey, value: string) => void;
  setFilters: Dispatch<SetStateAction<FilterState>>;
  clearFilters: () => void;
}

export const FilterGroup = ({
  options,
  filters,
  toggleFilter,
  setFilters,
  clearFilters,
}: FilterGroupProps) => {
  const OptionRow = ({
    label,
    count,
    isActive,
    onClick,
  }: {
    label: string;
    count?: number;
    isActive: boolean;
    onClick: () => void;
  }) => (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`
        flex items-center justify-between transition-all duration-200 w-full cursor-pointer
        px-2.5 py-2 rounded-lg border text-xs font-medium
        lg:border-none lg:bg-transparent lg:px-0 lg:py-0.5
        ${
          isActive
            ? "bg-[#4A3728]/5 border-[#4A3728] text-[#4A3728] dark:bg-[#4A3728]/15 dark:text-[#D4B896]"
            : "bg-transparent border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
        }
      `}
    >
      <span className="flex items-center min-w-0">
        <span
          className={`
            hidden lg:flex w-4 h-4 border rounded-full mr-2.5 items-center justify-center transition-all shrink-0
            ${
              isActive
                ? "bg-[#4A3728] border-[#4A3728] dark:bg-[#D4B896] dark:border-[#D4B896]"
                : "border-zinc-300 dark:border-zinc-700"
            }
          `}
        >
          <FiCheck
            className={`w-2.5 h-2.5 transition-opacity ${
              isActive
                ? "opacity-100 text-white dark:text-zinc-950"
                : "opacity-0"
            }`}
            aria-hidden="true"
          />
        </span>
        <span className="truncate">{label}</span>
      </span>
      {typeof count === "number" && (
        <span className="ml-2 text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500 shrink-0">
          {count}
        </span>
      )}
    </button>
  );

  const renderFacetList = (
    title: string,
    key: ArrayFilterKey,
    items: FacetOption[],
    defaultOpen = false,
  ) => {
    if (!items || items.length === 0) return null;
    return (
      <FilterSection title={title} defaultOpen={defaultOpen}>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:space-y-1.5">
          {items.map((item) => (
            <OptionRow
              key={item.value}
              label={item.label}
              count={item.count}
              isActive={filters[key].includes(item.value)}
              onClick={() => toggleFilter(key, item.value)}
            />
          ))}
        </div>
      </FilterSection>
    );
  };

  const handleMinPriceChange = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.max(0, Math.min(parsed, filters.priceRange[1]));
    setFilters((prev) => ({ ...prev, priceRange: [clamped, prev.priceRange[1]] }));
  };

  const handleMaxPriceChange = (raw: string) => {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.min(
      options.maxPrice,
      Math.max(parsed, filters.priceRange[0]),
    );
    setFilters((prev) => ({ ...prev, priceRange: [prev.priceRange[0], clamped] }));
  };

  return (
    <div className="space-y-4">
      {renderFacetList("Categoría", "categories", options.categories, true)}
      {renderFacetList(
        "Subcategoría",
        "subcategories",
        options.subcategories,
        true,
      )}

      {renderFacetList(
        options.rule.sizeLabel || "Tamaño",
        "sizes",
        options.sizes,
        true,
      )}

      {renderFacetList(
        options.rule.widthLabel || "Ancho",
        "widths",
        options.widths,
        false,
      )}

      {renderFacetList(
        options.rule.heightLabel || "Altura",
        "heights",
        options.heights,
        false,
      )}

      {renderFacetList(
        options.rule.drawerLabel || "Cajones",
        "drawers",
        options.drawers,
        false,
      )}

      {options.colors.length > 0 && (
        <FilterSection title="Color o acabado" defaultOpen>
          <ColorFilter
            colors={options.colors}
            selectedColors={filters.colors}
            onToggle={(val) => toggleFilter("colors", val)}
          />
        </FilterSection>
      )}

      {renderFacetList(
        options.rule.styleLabel || "Estilo",
        "styles",
        options.styles,
        false,
      )}

      {renderFacetList("Material", "materials", options.materials, false)}

      <FilterSection title="Rango de precio" defaultOpen>
        <div className="space-y-3 mt-1">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label
                htmlFor="filter-price-min"
                className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1"
              >
                Mínimo ($)
              </label>
              <input
                id="filter-price-min"
                type="number"
                min={0}
                max={filters.priceRange[1]}
                step={10}
                value={filters.priceRange[0]}
                onChange={(e) => handleMinPriceChange(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="filter-price-max"
                className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-1"
              >
                Máximo ($)
              </label>
              <input
                id="filter-price-max"
                type="number"
                min={filters.priceRange[0]}
                max={options.maxPrice}
                step={10}
                value={filters.priceRange[1]}
                onChange={(e) => handleMaxPriceChange(e.target.value)}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <input
              type="range"
              min={0}
              max={options.maxPrice}
              step={25}
              aria-label="Precio máximo"
              value={filters.priceRange[1]}
              onChange={(e) => handleMaxPriceChange(e.target.value)}
              className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#4A3728]"
            />
            <div className="flex justify-between mt-1.5 text-[11px] text-zinc-500 dark:text-zinc-400 tabular-nums">
              <span>${filters.priceRange[0].toLocaleString("es-EC")}</span>
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                ${filters.priceRange[1].toLocaleString("es-EC")}
              </span>
            </div>
          </div>
        </div>
      </FilterSection>

      <button
        type="button"
        onClick={clearFilters}
        className="flex items-center gap-2 text-xs justify-center font-semibold uppercase tracking-wider text-zinc-500 hover:text-red-600 transition-colors pt-5 border-t border-zinc-100 dark:border-zinc-900 w-full cursor-pointer"
      >
        <Trash className="w-4 h-4" /> Restablecer filtros
      </button>
    </div>
  );
};
