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
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ProductWithRelations } from "@/types/product-service";
import {
  buildProductPath,
  formatPriceEC,
  getDiscountedPrice,
  getProductColorVariants,
  normalizeColorKey,
} from "@/utils/product-variants";
import { getCommercialProductName } from "@/utils/product-name";
import { Whatsapp } from "@/utils/icons/social";

interface ProductCardProps {
  product: ProductWithRelations;
  index: number;
  priority?: boolean;
}

const FALLBACK_IMAGE =
  "https://res.cloudinary.com/dwvruzkll/image/upload/v1769123783/dormitorio_ig6v5k.webp";

const emptySubscribe = () => () => {};

export default function ProductCard({
  product,
  index,
  priority = false,
}: ProductCardProps) {
  const { addToCart, isInCart } = useCartStore();
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const isFav = isMounted && isFavorite(product.id);

  const colorVariants = useMemo(
    () => getProductColorVariants(product),
    [product],
  );

  const [selectedColor, setSelectedColor] = useState<string | null>(
    () => colorVariants[0]?.color ?? null,
  );
  const [failedPrimarySrc, setFailedPrimarySrc] = useState<string | null>(null);
  const [failedSecondarySrc, setFailedSecondarySrc] = useState<string | null>(
    null,
  );

  const activeColorOption = useMemo(() => {
    if (!colorVariants.length) return null;
    if (!selectedColor) return colorVariants[0];
    return (
      colorVariants.find(
        (v) => normalizeColorKey(v.color) === normalizeColorKey(selectedColor),
      ) || colorVariants[0]
    );
  }, [colorVariants, selectedColor]);

  const activeVariant = activeColorOption?.variant || product.variants?.[0];
  const inCart = isInCart(product.id, activeVariant?.id);

  const rawImageUrl =
    activeColorOption?.primaryImage ||
    product.images?.[0]?.url ||
    FALLBACK_IMAGE;
  const rawSecondImageUrl = activeColorOption?.secondaryImage || null;

  const getOptimizedImage = (url: string, width: number = 800) => {
    if (!url || !url.includes("cloudinary.com")) return url;
    return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
  };

  const imageUrl = getOptimizedImage(rawImageUrl, 700);

  const productPath = buildProductPath(
    product.category,
    product.subcategory,
    product.name,
    activeColorOption?.color,
    product.slug,
  );

  const displayName = useMemo(
    () =>
      getCommercialProductName(product.name, {
        color:
          colorVariants.length === 1
            ? colorVariants[0]?.color
            : activeColorOption?.color,
        appendColorIfMissing: colorVariants.length === 1,
      }),
    [product.name, colorVariants, activeColorOption?.color],
  );

  const [isHovered, setIsHovered] = useState(false);

  const activeBasePrice =
    activeVariant?.price != null && activeVariant.price > 0
      ? activeVariant.price
      : (product.price ?? 0);
  const finalPrice = getDiscountedPrice(activeBasePrice, product.discount);
  const hasDiscount =
    (product.discount ?? 0) > 0 && finalPrice < activeBasePrice;
  const cartStatus = isMounted && inCart;

  const { hasMultiplePrices, extraSizesCount } = useMemo(() => {
    const variants = Array.isArray(product.variants) ? product.variants : [];
    const prices = new Set(
      variants.map((v) =>
        v.price != null && v.price > 0 ? v.price : product.price,
      ),
    );
    const sizeKeys = new Set(
      variants
        .map((v) =>
          v.sizeLabel?.trim() ||
          (v.dimensions
            ? `${v.dimensions.height}x${v.dimensions.width}x${v.dimensions.depth}`
            : ""),
        )
        .filter(Boolean),
    );
    return {
      hasMultiplePrices: prices.size > 1,
      extraSizesCount: Math.max(0, sizeKeys.size - 1),
    };
  }, [product.variants, product.price]);

  const prefetchedUrlsRef = useRef<Set<string>>(new Set());
  const swatchRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const prefetchVariantImage = (url: string | null) => {
    if (!url || typeof window === "undefined") return;
    const optimized = getOptimizedImage(url, 700);
    if (prefetchedUrlsRef.current.has(optimized)) return;
    prefetchedUrlsRef.current.add(optimized);
    const img = new window.Image();
    img.src = optimized;
  };

  const handleSelectColor = (
    e: React.MouseEvent,
    color: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedColor(color);
  };

  const handleSwatchKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
    total: number,
  ) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIdx =
      e.key === "ArrowRight"
        ? (idx + 1) % total
        : (idx - 1 + total) % total;
    const targetOption = colorVariants[nextIdx];
    if (targetOption) {
      setSelectedColor(targetOption.color);
      swatchRefs.current[nextIdx]?.focus();
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (inCart) return;
    addToCart({
      id: product.id,
      name: displayName,
      price: finalPrice,
      quantity: 1,
      image: imageUrl,
      variantId: activeVariant?.id,
      sku: activeVariant?.sku || product.sku || "N/A",
      variantName:
        activeColorOption?.color || activeVariant?.color || "No especificado",
      dimensions: activeVariant?.dimensions
        ? `${activeVariant.dimensions.height}x${activeVariant.dimensions.width}x${activeVariant.dimensions.depth}cm`
        : activeVariant?.sizeLabel || "Estándar",
      materials: product.materials?.join(", ") || "Melamina",
      category: product.category ?? undefined,
      subcategory: product.subcategory ?? undefined,
    });

    toast.success("¡Añadido al carrito!", {
      description: activeColorOption?.color
        ? `${displayName} · ${activeColorOption.color}`
        : displayName,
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
      name: displayName,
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
    const dims = activeVariant?.dimensions
      ? `${activeVariant.dimensions.width}x${activeVariant.dimensions.height}x${activeVariant.dimensions.depth} cm`
      : activeVariant?.sizeLabel || "Medidas estándar";
    const formattedPrice = formatPriceEC(finalPrice);
    const finishName =
      activeColorOption?.color ||
      activeVariant?.color ||
      product.colors?.[0] ||
      "A eleccion";
    const message = `Hola Muebles Maldonado, me interesa cotizar este mueble:\n\n*Producto:* ${displayName}\n*Codigo:* ${activeVariant?.sku || product.sku || "N/A"}\n*Precio:* $${formattedPrice}\n*Medidas:* ${dims}\n*Acabado/Color:* ${finishName}\n\nTienen disponibilidad y entrega en Quito?`;
    window.open(
      `https://wa.me/593959504842?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  const imgError = failedPrimarySrc === rawImageUrl;
  const imgError2 =
    rawSecondImageUrl !== null && failedSecondarySrc === rawSecondImageUrl;

  const visibleVariantThumbs = colorVariants.slice(0, 4);
  const extraVariantsCount = Math.max(0, colorVariants.length - 4);
  const deliveryLabel = `${product.deliveryDays || 8} días`;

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
          aria-label={
            activeColorOption?.color
              ? `Ver detalles de ${displayName} en acabado ${activeColorOption.color}`
              : `Ver detalles de ${displayName}`
          }
          className="block w-full h-full relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#634E3A]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Image
            src={imgError ? FALLBACK_IMAGE : rawImageUrl}
            onError={() => setFailedPrimarySrc(rawImageUrl)}
            alt={
              activeColorOption?.color
                ? `${displayName} en acabado ${activeColorOption.color}`
                : displayName
            }
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes="(max-width: 479px) 92vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="object-cover object-center transition-transform duration-700 group-hover/img:scale-105"
          />
          {rawSecondImageUrl && rawSecondImageUrl !== rawImageUrl && (
            <Image
              src={imgError2 ? FALLBACK_IMAGE : rawSecondImageUrl}
              onError={() => setFailedSecondarySrc(rawSecondImageUrl)}
              alt={`${displayName} - Vista alternativa`}
              fill
              sizes="(max-width: 479px) 92vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
              className={`object-cover object-center transition-all duration-500 group-hover/img:scale-105 absolute inset-0 z-10 ${
                isHovered && !imgError2 ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </Link>

        <div className="absolute top-2 right-2 z-30 flex flex-col gap-1.5">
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
                : "bg-black/25 text-white hover:bg-white hover:text-red-500 scale-95 hover:scale-100"
            }`}
          >
            {isFav ? (
              <HeartFilled
                className="w-4 h-4 sm:w-[18px] sm:h-[18px]"
                aria-hidden="true"
              />
            ) : (
              <Heart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>

        {hasDiscount && product.discount !== null && (
          <div
            className={`absolute top-2 left-2 z-20 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wide shadow-sm text-white transition-all duration-300 pointer-events-none ${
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

        {colorVariants.length > 1 && (
          <div
            role="group"
            aria-label={`Variantes de color para ${product.name}`}
            className="absolute bottom-2 left-2 z-20 inline-flex items-center gap-1 p-1 rounded-xl bg-white/92 dark:bg-[#121212]/85 backdrop-blur-md border border-black/8 dark:border-white/12 shadow-sm max-w-[calc(100%-1rem)]"
          >
            {visibleVariantThumbs.map((option, idx) => {
              const isSelected =
                normalizeColorKey(activeColorOption?.color) ===
                normalizeColorKey(option.color);
              return (
                <button
                  key={option.color}
                  ref={(el) => {
                    swatchRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={(e) => handleSelectColor(e, option.color)}
                  onMouseEnter={() =>
                    prefetchVariantImage(option.primaryImage)
                  }
                  onFocus={() => prefetchVariantImage(option.primaryImage)}
                  onKeyDown={(e) =>
                    handleSwatchKeyDown(e, idx, visibleVariantThumbs.length)
                  }
                  title={option.color}
                  aria-label={`Ver acabado ${option.color}`}
                  aria-pressed={isSelected}
                  className={`relative w-[22px] h-[22px] sm:w-7 sm:h-7 rounded-lg overflow-hidden transition-all duration-200 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728] dark:focus-visible:ring-[#D4B896] ${
                    isSelected
                      ? "ring-2 ring-[#4A3728] dark:ring-[#D4B896] ring-offset-1 ring-offset-white dark:ring-offset-[#121212] scale-[1.04] opacity-100"
                      : "ring-1 ring-black/12 dark:ring-white/15 opacity-80 hover:opacity-100 hover:scale-105"
                  }`}
                >
                  {option.swatchImage ? (
                    <Image
                      src={option.swatchImage}
                      alt={option.color}
                      fill
                      sizes="32px"
                      className="object-cover object-center"
                    />
                  ) : (
                    <span
                      className="block w-full h-full"
                      style={{ backgroundColor: option.hex }}
                    />
                  )}
                </button>
              );
            })}

            {extraVariantsCount > 0 && (
              <Link
                href={productPath}
                aria-label={`Ver ${extraVariantsCount} acabados más de ${product.name}`}
                className="h-[22px] sm:h-7 px-1.5 sm:px-2 rounded-lg bg-zinc-100/90 dark:bg-zinc-800/90 hover:bg-[#4A3728] hover:text-white dark:hover:bg-[#D4B896] dark:hover:text-zinc-950 text-[10px] sm:text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 flex items-center justify-center transition-colors shrink-0"
              >
                +{extraVariantsCount}
              </Link>
            )}
          </div>
        )}
      </div>

      <div className="px-2.5 pt-2 pb-2.5 sm:px-3 sm:pt-2.5 sm:pb-3 flex flex-col flex-1 gap-1.5 cursor-default">
        <div className="flex flex-col gap-1">
          <Link
            href={productPath}
            title={displayName}
            className="focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#634E3A] rounded block"
          >
            <h3 className="text-[13px] sm:text-sm font-medium text-zinc-900 dark:text-zinc-100 line-clamp-2 leading-tight group-hover:text-[#4A3728] dark:group-hover:text-[#D4B896] transition-colors duration-200">
              {displayName}
            </h3>
          </Link>

          <div className="space-y-0.5">
            <div className="flex items-center justify-between gap-1.5">
              {activeColorOption ? (
                <div className="inline-flex items-center gap-1 min-w-0 px-1.5 sm:px-2 py-0.5 rounded-full bg-[#FAF9F7] dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                  <span
                    className="relative w-2.5 h-2.5 rounded-full ring-1 ring-black/15 dark:ring-white/20 shrink-0 overflow-hidden"
                    style={{ backgroundColor: activeColorOption.hex }}
                  >
                    {activeColorOption.swatchImage && (
                      <Image
                        src={activeColorOption.swatchImage}
                        alt=""
                        fill
                        sizes="16px"
                        className="object-cover"
                      />
                    )}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-medium text-zinc-700 dark:text-zinc-200 capitalize truncate">
                    {activeColorOption.color}
                  </span>
                </div>
              ) : (
                <span className="text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                  {product.materials?.[0] || "Melamina"}
                </span>
              )}

              <div className="inline-flex items-center gap-0.5 sm:gap-1 text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400 shrink-0 tabular-nums whitespace-nowrap">
                <Truck
                  className="w-3 h-3 text-[#567249] dark:text-[#A68B67]"
                  aria-hidden="true"
                />
                <span>{deliveryLabel}</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-1.5">
              {activeVariant?.dimensions ? (
                <p
                  className="text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400 tracking-wide truncate tabular-nums"
                  title={`Alto ${activeVariant.dimensions.height}cm × Ancho ${activeVariant.dimensions.width}cm × Profundidad ${activeVariant.dimensions.depth}cm`}
                >
                  {activeVariant.dimensions.height}×
                  {activeVariant.dimensions.width}×
                  {activeVariant.dimensions.depth} cm
                </p>
              ) : (
                <p className="text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                  {product.materials?.[0] || "Fabricación a medida"}
                </p>
              )}

              {extraSizesCount > 0 && (
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800/90 text-zinc-600 dark:text-zinc-300 shrink-0 tabular-nums whitespace-nowrap">
                  +{extraSizesCount} {extraSizesCount === 1 ? "med." : "meds."}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-1.5 sm:gap-2 pt-1.5 border-t border-zinc-100 dark:border-white/5">
          <div className="flex flex-col items-start min-w-0 tabular-nums cursor-default">
            {(hasMultiplePrices || hasDiscount) && (
              <div className="flex items-center gap-1 text-[10px] sm:text-[11px] leading-tight mb-0.5 max-w-full">
                {hasMultiplePrices && (
                  <span className="font-medium text-zinc-500 dark:text-zinc-400 shrink-0">
                    Desde
                  </span>
                )}
                {hasDiscount && (
                  <span className="font-medium text-zinc-500 dark:text-zinc-400 line-through whitespace-nowrap truncate">
                    <span className="sr-only">Precio original: </span>$
                    {formatPriceEC(activeBasePrice)}
                  </span>
                )}
              </div>
            )}
            <span className="text-[13px] min-[400px]:text-sm sm:text-base font-semibold text-zinc-900 dark:text-white leading-none whitespace-nowrap">
              <span className="sr-only">Precio actual: </span>$
              {formatPriceEC(finalPrice)}
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleWhatsAppQuote}
              title={`Cotizar ${displayName} por WhatsApp`}
              aria-label={`Cotizar ${displayName} por WhatsApp`}
              className="h-7 w-7 sm:h-8 sm:w-8 2xl:w-auto 2xl:px-2.5 rounded-lg sm:rounded-xl bg-emerald-50 text-[#166534] border border-emerald-700/20 hover:bg-[#166534] hover:text-white dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-500/30 dark:hover:bg-emerald-700 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534] flex items-center justify-center gap-1 text-xs font-semibold transition-colors active:scale-95 cursor-pointer"
            >
              <Whatsapp
                className="w-3.5 h-3.5 shrink-0"
                aria-hidden="true"
              />
              <span className="hidden 2xl:inline">Cotizar</span>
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
              className={`h-7 w-7 sm:h-8 sm:w-8 shrink-0 rounded-lg sm:rounded-xl flex items-center justify-center text-xs font-medium transition-all shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-white ${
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
