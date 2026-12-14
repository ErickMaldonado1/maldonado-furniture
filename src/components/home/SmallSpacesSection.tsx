"use client";

import Link from "next/link";
import { ProductWithRelations } from "@/types/product-service";
import { ProductCarouselTrack } from "./ProductCarouselTrack";
import { ArrowNarrowRight } from "@/utils/icons/actions";

interface SmallSpacesSectionProps {
  products: ProductWithRelations[];
}

export default function SmallSpacesSection({
  products,
}: SmallSpacesSectionProps) {
  if (!products || products.length === 0) return null;

  return (
    <section className="py-8 md:py-14 bg-[#FAF9F7] dark:bg-[#080808] border-y border-zinc-200/50 dark:border-white/5 overflow-hidden transition-colors">
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 md:mb-10 border-b border-zinc-200/70 dark:border-zinc-800/50 pb-6 gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-none">
              Soluciones para{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037] dark:from-[#C4A482] dark:to-[#E0CCA7]">
                Espacios Pequeños
              </span>
            </h2>
            <p className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-300 mt-2 max-w-xl">
              Muebles compactos, modulares y de doble función diseñados para
              aprovechar cada centímetro en departamentos y suites.
            </p>
          </div>

          <Link
            href="/productos"
            className="group flex items-center gap-2 text-sm md:text-base text-zinc-900 dark:text-zinc-100 hover:text-[#4A3728] dark:hover:text-[#D4B896] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#634E3A] rounded"
            aria-label="Explorar todo el catálogo"
          >
            <span className="hidden sm:inline">EXPLORAR CATÁLOGO</span>
            <span className="sm:hidden">CATÁLOGO</span>
            <ArrowNarrowRight
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#4A3728] dark:text-[#D4B896] group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>

        <ProductCarouselTrack
          products={products}
          autoPlayMs={0}
          keyPrefix="small-spaces"
        />
      </div>
    </section>
  );
}
