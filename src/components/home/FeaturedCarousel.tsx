"use client";

import Link from "next/link";
import { ProductWithRelations } from "@/types/product-service";
import { ProductCarouselTrack } from "./ProductCarouselTrack";
import { ArrowNarrowRight } from "@/utils/icons/actions";

interface FeaturedProps {
  products: ProductWithRelations[];
  title?: string;
  highlightWord?: string;
  subtitle?: string;
}

export default function FeaturedCarousel({
  products,
  title = "Productos",
  highlightWord = "Destacados",
  subtitle,
}: FeaturedProps) {
  if (!products || products.length === 0) return null;

  return (
    <section className="py-8 md:py-14 bg-white dark:bg-[#050505] overflow-hidden">
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6 md:mb-10 border-b border-zinc-100 dark:border-zinc-800/50 pb-6">
          <div>
            {subtitle && (
              <span className="label-premium block mb-1 text-[#634E3A] dark:text-[#D4B896]">
                {subtitle}
              </span>
            )}
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-none">
              {title}{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037]">
                {highlightWord}
              </span>
            </h2>
          </div>

          <Link
            href="/productos"
            className="group flex items-center gap-2 text-sm md:text-base text-zinc-900 dark:text-zinc-100 hover:text-[#4A3728] dark:hover:text-[#D4B896] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#634E3A] rounded"
            aria-label="Ver colección de productos"
          >
            <span className="hidden sm:inline">VER CATÁLOGO COMPLETO</span>
            <span className="sm:hidden">CATÁLOGO</span>
            <ArrowNarrowRight
              className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform text-[#4A3728]"
              aria-hidden="true"
            />
          </Link>
        </div>

        <ProductCarouselTrack
          products={products}
          autoPlayMs={5000}
          keyPrefix="featured"
        />
      </div>
    </section>
  );
}
