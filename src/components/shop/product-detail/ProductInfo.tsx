"use client";

import Link from "next/link";
import { CheckBadge } from "@/utils/icons/layout";
import { ProductWithRelations } from "@/types/product-service";
import { slugify } from "@/utils/slug_url";
import { getCategoryLabel, getSubcategoryLabel } from "@/utils/categories";
import { getCommercialProductName } from "@/utils/product-name";

interface ProductInfoProps {
  product: ProductWithRelations;
  selectedVariant:
    | (ProductWithRelations["variants"][number] & { name?: string | null })
    | null
    | undefined;
}

export function ProductInfo({ product, selectedVariant }: ProductInfoProps) {
  const currentSKU = selectedVariant?.sku || product.sku || "";
  const activeColor =
    selectedVariant?.color ||
    (product.colors?.length === 1 ? product.colors[0] : null);
  const currentTitle = getCommercialProductName(
    selectedVariant?.name || product.name,
    {
      color: activeColor,
      appendColorIfMissing: Boolean(activeColor),
    },
  );

  const categorySlug = slugify(product.category || "dormitorio");
  const subcategorySlug = slugify(product.subcategory || "camas-lineales");
  const categoryLabel = getCategoryLabel(categorySlug);
  const subcategoryLabel = getSubcategoryLabel(categorySlug, subcategorySlug);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-2.5">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
        <Link
          href="/"
          className="hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          Inicio
        </Link>
        <span className="text-zinc-300 dark:text-zinc-600" aria-hidden="true">/</span>
        <Link
          href={`/${categorySlug}`}
          className="hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          {categoryLabel}
        </Link>
        <span className="text-zinc-300 dark:text-zinc-600" aria-hidden="true">/</span>
        <Link
          href={`/${categorySlug}/${subcategorySlug}`}
          className="text-zinc-800 dark:text-zinc-200 hover:text-[#4A3728] dark:hover:text-[#D4B896] transition-colors"
        >
          {subcategoryLabel}
        </Link>
      </nav>

      <div>
        <h1 className="text-[clamp(1.5rem,2.5vw,2.25rem)] font-medium text-zinc-900 dark:text-white leading-tight">
          {currentTitle}
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {currentSKU && (
          <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 rounded-md border border-zinc-200/80 dark:border-zinc-700/60 uppercase tracking-wider">
            <span>SKU: <span className="font-mono text-zinc-900 dark:text-white">{currentSKU}</span></span>
          </div>
        )}

        <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-300/80 dark:border-emerald-700/50 uppercase tracking-wider">
          <CheckBadge className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Producto Bajo Pedido</span>
        </div>
      </div>

      <div className="flex items-center gap-4 pt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
        <button
          onClick={() => scrollToSection("descripcion")}
          className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          Descripción
        </button>
        <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <button
          onClick={() => scrollToSection("dimensiones")}
          className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          Características
        </button>
      </div>
    </div>
  );
}
