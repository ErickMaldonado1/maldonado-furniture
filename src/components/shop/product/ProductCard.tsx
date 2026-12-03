"use client";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "@/utils/icons/navigation";
import { CartPlusIcon, HeartFilled } from "@/utils/icons/actions";
import { CheckBadge } from "@/utils/icons/layout";
import { Truck } from "@/utils/icons/shop";
import { toast } from "sonner";
import { useCartStore } from "@/store/cart-store";
import { useFavoritesStore } from "@/store/favorites-store";
import { slugify } from "@/utils/slug_url";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ProductWithRelations } from "@/types/product-service";
import cloudinaryLoader from "@/utils/cloudinaryLoader";
import { COLOR_MAP } from "@/utils/filter-textures";
import { Whatsapp } from "@/utils/icons/social";

interface ProductCardProps {
  product: ProductWithRelations;
  index: number;
  priority?: boolean;
}

export default function ProductCard({
  product,
  index,
  priority = false,
}: ProductCardProps) {
  const router = useRouter();
  const { addToCart, isInCart } = useCartStore();
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  const isFav = isFavorite(product.id);
  const firstVariant = product.variants?.[0];
  const inCart = isInCart(product.id, firstVariant?.id);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const rawImageUrl =
    product.images?.[0]?.url ||
    "https://res.cloudinary.com/dwvruzkll/image/upload/v1769123783/dormitorio_ig6v5k.webp";
  const rawSecondImageUrl = product.images?.[1]?.url || null;

  const getOptimizedImage = (url: string, width: number = 800) => {
    if (!url || !url.includes("cloudinary.com")) return url;
    return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
  };

  const imageUrl = getOptimizedImage(rawImageUrl, 700);

  const secondImageUrl = rawSecondImageUrl
    ? getOptimizedImage(rawSecondImageUrl, 700)
    : null;

  const productPath =
    `/${slugify(product.category || "")}/${slugify(product.subcategory || "")}/${slugify(product.name)}`.replace(
      /\/+/g,
      "/",
    );

  const [isHovered, setIsHovered] = useState(false);

  const hasDiscount = (product.discount ?? 0) > 0;
  const finalPrice = hasDiscount
    ? product.price - (product.price * (product.discount ?? 0)) / 100
    : product.price;
  const cartStatus = isMounted && inCart;

  const colorSwatches = useMemo(() => {
    const rawColors = [
      ...(Array.isArray(product.variants)
        ? product.variants.map((v) => v.color).filter(Boolean)
        : []),
      ...(Array.isArray(product.colors) ? product.colors : []),
    ] as string[];

    const unique = Array.from(
      new Set(rawColors.map((c) => c.trim()).filter(Boolean)),
    );

    return unique.map((name) => {
      const lower = name.toLowerCase();
      const mapKey = Object.keys(COLOR_MAP).find(
        (k) => k.toLowerCase() === lower,
      );
      return {
        name,
        hex: mapKey ? COLOR_MAP[mapKey] : "#C8B8A6",
      };
    });
  }, [product.variants, product.colors]);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (inCart) return;
    addToCart({
      id: product.id,
      name: product.name,
      price: finalPrice,
      quantity: 1,
      image: imageUrl,
      variantId: firstVariant?.id,
      sku: firstVariant?.sku || "N/A",
      variantName: firstVariant?.color || "No especificado",
      dimensions: firstVariant?.dimensions
        ? `${firstVariant.dimensions.height}x${firstVariant.dimensions.width}x${firstVariant.dimensions.depth}cm`
        : "Estándar",
      materials: product.materials?.join(", ") || "Melamina",
      category: product.category ?? undefined,
      subcategory: product.subcategory ?? undefined,
    });

    toast.success("¡Añadido al carrito!", {
      description: product.name,
      duration: 3000,
      style: {
        background: "#F9F7F4",
        color: "#5D4037",
        border: "1px solid #EDE8E0",
      },
      className: "font-bold",
    });
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    toggleFavorite({
      id: product.id,
      name: product.name,
      image: imageUrl,
      price: finalPrice,
      category: product.category ?? undefined,
      subcategory: product.subcategory ?? undefined,
    });

    if (!isFav) {
      toast.success("Añadido a favoritos", {
        icon: <HeartFilled className="text-red-500" />,
        duration: 3000,
        style: {
          background: "#F9F7F4",
          color: "#5D4037",
          border: "1px solid #EDE8E0",
        },
      });
    } else {
      toast.info("Eliminado de favoritos", {
        duration: 3000,
        style: {
          background: "#F9F7F4",
          color: "#5D4037",
          border: "1px solid #EDE8E0",
        },
      });
    }
  };

  const handleWhatsAppQuote = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const dims = firstVariant?.dimensions
      ? `${firstVariant.dimensions.width}x${firstVariant.dimensions.height}x${firstVariant.dimensions.depth} cm`
      : "Medidas estándar";
    const formattedPrice = finalPrice.toLocaleString("es-EC", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    const message = `Hola Muebles Maldonado, me interesa cotizar este mueble:\n\n*Producto:* ${product.name}\n*Codigo:* ${firstVariant?.sku || product.sku || "N/A"}\n*Precio:* $${formattedPrice}\n*Medidas:* ${dims}\n*Acabado/Color:* ${firstVariant?.color || product.colors?.[0] || "A eleccion"}\n\nTienen disponibilidad y entrega en Quito?`;
    window.open(
      `https://wa.me/593959504842?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  const [imgError, setImgError] = useState(false);
  const [imgError2, setImgError2] = useState(false);

  const fallbackImage =
    "https://res.cloudinary.com/dwvruzkll/image/upload/v1769123783/dormitorio_ig6v5k.webp";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group bg-white dark:bg-[#161616] flex flex-col h-full border border-zinc-200/80 dark:border-zinc-800/90 hover:border-[#4A3728]/35 dark:hover:border-[#D4B896]/30 rounded-2xl overflow-hidden transition-all duration-300 shadow-xs hover:shadow-lg cursor-default"
    >
      <div className="relative w-full aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-900 group/img">
        <Link
          href={productPath}
          aria-label={`Ver detalles de ${product.name}`}
          className="block w-full h-full relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#634E3A]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Image
            loader={cloudinaryLoader}
            src={imgError ? fallbackImage : rawImageUrl}
            onError={() => setImgError(true)}
            alt={product.name}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 320px"
            className="object-cover object-center transition-transform duration-700 group-hover/img:scale-105"
          />
          {rawSecondImageUrl && (
            <Image
              loader={cloudinaryLoader}
              src={imgError2 ? fallbackImage : rawSecondImageUrl}
              onError={() => setImgError2(true)}
              alt={`${product.name} - Vista alternativa`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 320px"
              className={`object-cover object-center transition-all duration-500 group-hover/img:scale-105 absolute inset-0 z-10 ${
                isHovered && !imgError2 ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </Link>

        <div className="absolute top-2 right-2 z-30 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleToggleFavorite}
            aria-label={
              isFav
                ? `Eliminar ${product.name} de favoritos`
                : `Añadir ${product.name} a favoritos`
            }
            className={`p-1.5 sm:p-2 rounded-full backdrop-blur-md transition-all duration-300 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 cursor-pointer ${
              isFav
                ? "bg-white text-red-500"
                : "bg-black/20 text-white hover:bg-white hover:text-red-500 scale-90 hover:scale-100"
            }`}
          >
            {isFav ? (
              <HeartFilled
                className="w-4 h-4 sm:w-5 sm:h-5"
                aria-hidden="true"
              />
            ) : (
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="hidden sm:flex absolute bottom-3 left-3 items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 dark:bg-black/70 backdrop-blur-md shadow-sm z-20 border border-black/5 dark:border-white/10 transition-all duration-300 pointer-events-none">
          <Truck
            className="w-3.5 h-3.5 text-[#567249] dark:text-[#A68B67]"
            aria-hidden="true"
          />
          <span className="text-xs font-semibold text-neutral-800 dark:text-zinc-200">
            {product.deliveryDays || 8} días
          </span>
        </div>

        {hasDiscount && product.discount !== null && (
          <div
            className={`absolute top-3 left-3 z-20 px-2.5 py-1 rounded-sm text-xs font-semibold shadow-sm text-white transition-all duration-300 pointer-events-none ${
              product.discount >= 10
                ? "bg-rose-800 shadow-rose-900/20"
                : product.discount > 5
                  ? "bg-[#36552E]"
                  : "bg-stone-900"
            }`}
          >
            -{product.discount}%
          </div>
        )}
      </div>

      <div className="p-3 sm:p-4 flex flex-col flex-1 gap-2 cursor-default">
        <div className="flex-1 space-y-1.5">
          <Link
            href={productPath}
            title={product.name}
            className="focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#634E3A] rounded block"
          >
            <h3 className="text-sm sm:text-base font-medium text-zinc-900 dark:text-zinc-100 line-clamp-2 min-h-[2.5rem] sm:min-h-[2.85rem] leading-snug group-hover:text-[#4A3728] dark:group-hover:text-[#D4B896] transition-colors duration-200">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-center justify-between gap-2 min-h-[1.25rem]">
            {product.variants?.[0]?.dimensions ? (
              <p
                className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 tracking-wide truncate"
                title={`Alto ${product.variants[0].dimensions.height}cm × Ancho ${product.variants[0].dimensions.width}cm × Profundidad ${product.variants[0].dimensions.depth}cm`}
              >
                {product.variants[0].dimensions.height} × {product.variants[0].dimensions.width} × {product.variants[0].dimensions.depth} cm
              </p>
            ) : (
              <span />
            )}

            {colorSwatches.length > 0 && (
              <div
                className="flex items-center gap-1 shrink-0"
                aria-label={`${colorSwatches.length} acabados disponibles`}
              >
                {colorSwatches.slice(0, 3).map((swatch) => (
                  <span
                    key={swatch.name}
                    title={swatch.name}
                    className="w-3 h-3 rounded-full ring-1 ring-black/15 dark:ring-white/20 shrink-0"
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
                {colorSwatches.length > 3 && (
                  <span className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
                    +{colorSwatches.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-zinc-100 dark:border-white/5">
          <div className="flex flex-col items-start cursor-default min-w-0">
            {hasDiscount && (
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 line-through leading-tight mb-0.5">
                <span className="sr-only">Precio original: </span>
                ${product.price.toLocaleString()}
              </span>
            )}
            <span className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-white leading-none">
              <span className="sr-only">Precio actual: </span>
              $
              {finalPrice.toLocaleString(undefined, {
                minimumFractionDigits: 2,
              })}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleWhatsAppQuote}
              title={`Cotizar ${product.name} por WhatsApp`}
              aria-label={`Cotizar ${product.name} por WhatsApp`}
              className="h-8 w-8 sm:h-9 sm:w-auto sm:px-2.5 rounded-lg bg-emerald-50 text-[#166534] border border-emerald-700/20 hover:bg-[#166534] hover:text-white dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-500/30 dark:hover:bg-emerald-700 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] flex items-center justify-center gap-1 text-xs font-semibold transition-colors active:scale-95 cursor-pointer"
            >
              <Whatsapp
                className="w-3.5 h-3.5 shrink-0"
                aria-hidden="true"
              />
              <span className="hidden md:inline">Cotizar</span>
            </button>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={cartStatus}
              aria-label={
                cartStatus
                  ? `${product.name} en la cesta`
                  : `Añadir ${product.name} al carrito`
              }
              title={
                cartStatus
                  ? `${product.name} en la cesta`
                  : `Añadir ${product.name} al carrito`
              }
              className={`h-8 w-8 sm:h-9 sm:w-9 rounded-lg flex items-center justify-center text-xs font-medium transition-all shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white ${
                cartStatus
                  ? "bg-zinc-200 text-zinc-700 cursor-not-allowed dark:bg-zinc-800 dark:text-zinc-300"
                  : "bg-[#141414] text-white hover:bg-[#4A3728] active:scale-95 dark:bg-white dark:text-black dark:hover:bg-[#D4B896]"
              }`}
            >
              <AnimatePresence mode="wait">
                {cartStatus ? (
                  <motion.div
                    key="check"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-1"
                  >
                    <CheckBadge
                      className="w-3.5 h-3.5 text-emerald-500"
                      aria-hidden="true"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="bag"
                    initial={{ opacity: 0, scale: 1.2 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-1"
                  >
                    <CartPlusIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
