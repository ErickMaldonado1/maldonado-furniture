"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight } from "@/utils/icons/navigation";
import { ProductWithRelations } from "@/types/product-service";
import { ProductCarouselTrack } from "./ProductCarouselTrack";

export interface EnvironmentTab {
  slug: string;
  label: string;
  products: ProductWithRelations[];
}

interface HomeTabsCarouselProps {
  tabs: EnvironmentTab[];
}

export default function HomeTabsCarousel({ tabs }: HomeTabsCarouselProps) {
  const availableTabs = useMemo(
    () => tabs.filter((t) => t.products.length > 0),
    [tabs],
  );
  const [activeSlug, setActiveSlug] = useState<string>(
    () => availableTabs[0]?.slug || "dormitorio",
  );

  const activeTab = useMemo(
    () =>
      availableTabs.find((t) => t.slug === activeSlug) ||
      availableTabs[0] ||
      null,
    [availableTabs, activeSlug],
  );

  const products = useMemo(
    () => (activeTab ? activeTab.products.slice(0, 8) : []),
    [activeTab],
  );

  if (!activeTab || availableTabs.length === 0) return null;

  return (
    <section className="py-10 md:py-16 bg-[#FAF9F7] dark:bg-[#080808] border-y border-zinc-200/60 dark:border-white/5 overflow-hidden transition-colors">
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-10 border-b border-zinc-200/70 dark:border-zinc-800/60 pb-6">
          <div>
            <span className="label-premium text-[#634E3A] dark:text-[#D4B896] block mb-1">
              Catálogo por Ambiente
            </span>
            <h2 className="text-[clamp(1.375rem,2.4vw,2.125rem)] font-medium text-zinc-900 dark:text-white leading-tight">
              Explora por{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037] dark:from-[#C4A482] dark:to-[#E0CCA7]">
                Espacio
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
            <div
              role="tablist"
              aria-label="Ambientes del hogar y oficina"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs"
            >
              {availableTabs.map((tab) => {
                const isActive = tab.slug === activeTab.slug;
                return (
                  <button
                    key={tab.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSlug(tab.slug)}
                    className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728] dark:focus-visible:ring-[#D4B896] ${
                      isActive
                        ? "bg-[#4A3728] text-white dark:bg-[#D4B896] dark:text-zinc-950 shadow-xs"
                        : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <Link
              href={`/${activeTab.slug}`}
              className="group flex items-center gap-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100 hover:text-[#4A3728] dark:hover:text-[#D4B896] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728] rounded px-1"
              aria-label={`Ver toda la colección de ${activeTab.label}`}
            >
              <span>Ver {activeTab.label}</span>
              <ArrowRight
                className="w-4 h-4 text-[#4A3728] dark:text-[#D4B896] group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div role="tabpanel" aria-label={`Productos de ${activeTab.label}`}>
          <ProductCarouselTrack
            key={activeTab.slug}
            products={products}
            autoPlayMs={6500}
            keyPrefix={activeTab.slug}
          />
        </div>
      </div>
    </section>
  );
}
