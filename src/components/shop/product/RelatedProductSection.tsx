"use client";

import ProductCard from "@/components/shop/product/ProductCard";
import { Product } from "@prisma/client";
import { ProductWithRelations } from "@/types/product-service";

interface RelatedProductsSectionProps {
  relatedProducts: (Product | ProductWithRelations)[];
}

export function RelatedProductsSection({
  relatedProducts,
}: RelatedProductsSectionProps) {
  if (!relatedProducts || relatedProducts.length === 0) return null;

  return (
    <section className="pt-8 md:pt-10 border-t border-zinc-100 dark:border-zinc-900">
      <div className="flex items-center justify-between mb-5 md:mb-6">
        <h2 className="text-[clamp(1.25rem,2vw,1.875rem)] font-medium text-zinc-900 dark:text-white leading-tight">
          Los Clientes también{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037] dark:from-[#C4A482] dark:to-[#E0CCA7]">
            vieron
          </span>
        </h2>
        <div className="h-px flex-1 bg-zinc-100 dark:bg-zinc-900 mx-8 hidden md:block" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
        {relatedProducts.slice(0, 4).map((p, idx) => (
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
