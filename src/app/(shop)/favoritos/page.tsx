"use client";

import { useSyncExternalStore } from "react";
import { useFavoritesStore } from "@/store/favorites-store";
import ProductCard from "@/components/shop/product/ProductCard";
import { ProductWithRelations } from "@/types/product-service";
import { Heart } from "@/utils/icons/navigation";
import Link from "next/link";

const emptySubscribe = () => () => {};

export default function FavoritesPage() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const { favorites } = useFavoritesStore();

  return (
    <main className="min-h-screen pt-24 md:pt-32 pb-20 bg-[#FDFCFB] dark:bg-[#050505] transition-colors">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-4 bg-zinc-100 dark:bg-zinc-900 rounded-full">
            <Heart className="w-4 h-4 text-3xl text-[#4A3728] dark:text-[#D4B896]" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold leading-tight text-zinc-900 dark:text-white">
              Mis Favoritos
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400 font-medium">
              Colección personal de deseos
            </p>
          </div>
        </div>

        {!mounted ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5 animate-pulse">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="aspect-3/4 rounded-2xl bg-zinc-100 dark:bg-zinc-900"
              />
            ))}
          </div>
        ) : favorites.length === 0 ? (
          <div className="py-20 text-center space-y-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-zinc-600 dark:text-zinc-400">
              Tu lista está vacía
            </h2>
            <Link
              href="/productos"
              className="inline-block px-8 py-3 bg-[#4A3728] text-white font-bold uppercase text-xs hover:bg-[#3D2C1F] transition-colors rounded-full"
            >
              Explorar Catálogo
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
            {favorites.map((fav) => {
              const mockProduct = {
                id: fav.id,
                name: fav.name,
                price: fav.price,
                images: [{ url: fav.image }],
                variants: [],
                category: "Favorito",
              } as unknown as ProductWithRelations;
              return (
                <ProductCard
                  key={fav.id}
                  product={mockProduct}
                  index={0}
                />
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
