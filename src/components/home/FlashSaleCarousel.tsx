"use client";

import Link from "next/link";
import { ProductWithRelations } from "@/types/product-service";
import { ProductCarouselTrack } from "./ProductCarouselTrack";
import { ArrowNarrowRight } from "@/utils/icons/actions";

interface FlashSaleCarouselProps {
  products: ProductWithRelations[];
}

export default function FlashSaleCarousel({
  products,
}: FlashSaleCarouselProps) {
  if (!products.length) return null;

  return (
    <section className="py-8 md:py-14 bg-white dark:bg-[#050505] overflow-hidden">
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 md:mb-10 border-b border-zinc-100 dark:border-zinc-800/50 pb-6 gap-2">
          <div>
            <span className="label-premium text-[#634E3A] dark:text-[#D4B896] block mb-1">
              Selección con Descuento
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-none">
              Oportunidades{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037] dark:from-[#A6866A] dark:to-[#D1B894]">
                del Mes
              </span>
            </h2>
          </div>

          <Link
            href="/productos?discount=true"
            className="group flex items-center gap-2 text-sm md:text-base text-zinc-900 dark:text-zinc-100 hover:text-[#4A3728] dark:hover:text-[#D4B896] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#634E3A] rounded"
            aria-label="Ver todas las promociones"
          >
            <span className="hidden sm:inline">VER TODAS LAS PROMOCIONES</span>
            <span className="sm:hidden">VER MÁS</span>
            <ArrowNarrowRight
              className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform text-[#4A3728] dark:text-[#A6866A]"
              aria-hidden="true"
            />
          </Link>
        </div>

        <ProductCarouselTrack
          products={products}
          autoPlayMs={5000}
          keyPrefix="flash"
        />
      </div>
    </section>
  );
}
