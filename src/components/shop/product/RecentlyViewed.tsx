"use client";

import { useSyncExternalStore } from "react";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import ProductCard from "@/components/shop/product/ProductCard";
import { ProductWithRelations } from "@/types/product-service";

const emptySubscribe = () => () => {};

export function RecentlyViewed({
  currentProduct,
}: {
  currentProduct: ProductWithRelations;
}) {
  const { recentProducts } = useRecentlyViewed(currentProduct);
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!isMounted || recentProducts.length === 0) return null;

  const displayedProducts = recentProducts.slice(0, 8);

  return (
    <section className="pt-8 md:pt-10 border-t border-zinc-100 dark:border-zinc-900 mt-8 md:mt-10">
      <div className="flex items-center justify-between mb-5 md:mb-6">
        <h2 className="text-[clamp(1.25rem,2vw,1.875rem)] font-medium text-zinc-900 dark:text-white leading-tight">
          Tu Historial de{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037] dark:from-[#C4A482] dark:to-[#E0CCA7]">
            Navegación
          </span>
        </h2>
        <div className="h-px flex-1 bg-zinc-100 dark:bg-zinc-900 mx-8 hidden md:block" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
        {displayedProducts.map((p, idx) => (
          <ProductCard
            key={p.id}
            product={p as ProductWithRelations}
            index={idx}
          />
        ))}
      </div>
    </section>
  );
}
