"use client";

import {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import { useCartStore } from "@/store/cart-store";
import { useFavoritesStore } from "@/store/favorites-store";
import { toast } from "sonner";
import { Product, ProductImage } from "@prisma/client";
import { ProductGallery } from "@/components/shop/product-detail/ProductGallery";
import { ProductInfo } from "@/components/shop/product-detail/ProductInfo";
import { ProductVariantSelector } from "@/components/shop/product-detail/ProductVariantSelector";
import { VariantDrawer } from "@/components/shop/product-detail/VariantDrawer";
import { ProductActions } from "@/components/shop/product-detail/ProductActions";
import { ProductDetailsContent } from "@/components/shop/product-detail/ProductDetailsContent";
import { RelatedProductsSection } from "@/components/shop/product/RelatedProductSection";
import { ProductWithRelations } from "@/types/product-service";
import {
  DbColorItem,
  ProductVariantItem,
  formatPriceEC,
  getDiscountedPrice,
} from "@/utils/product-variants";
import { getCommercialProductName } from "@/utils/product-name";
import { slugify } from "@/utils/slug_url";

const emptySubscribe = () => () => {};

const RecentlyViewed = dynamic(
  () =>
    import("@/components/shop/product/RecentlyViewed").then(
      (mod) => mod.RecentlyViewed,
    ),
  { ssr: false },
);

export interface SiblingProduct {
  id: string;
  name: string;
  sku: string;
  category: string | null;
  subcategory: string | null;
  colors: string[];
  images: Array<{ url: string; color: string | null }>;
}

export function ProductDetailClient({
  product,
  relatedProducts,
  siblingProducts = [],
  dbColors = [],
}: {
  product: ProductWithRelations & { careInstructions?: string | null };
  relatedProducts: Product[];
  siblingProducts?: SiblingProduct[];
  dbColors?: DbColorItem[];
}) {
  const initialVariant: ProductVariantItem | null =
    product.variants?.[0] || null;

  const [selectedVariant, setSelectedVariant] =
    useState<ProductVariantItem | null>(initialVariant);
  const [selectedColor, setSelectedColor] = useState<string | null>(
    initialVariant?.color || product.colors?.[0] || null,
  );
  const [selectedSize, setSelectedSize] = useState<string | null>(
    initialVariant?.sizeLabel || null,
  );
  const [selectedDimension, setSelectedDimension] = useState<string | null>(
    initialVariant?.dimensionLabel || null,
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerType, setDrawerType] = useState<"color" | "size">("color");

  const [quantity, setQuantity] = useState(1);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [showStickyMobileBar, setShowStickyMobileBar] = useState(false);
  const actionsTriggerRef = useRef<HTMLDivElement | null>(null);
  const { addToCart, isInCart } = useCartStore();
  const { isFavorite, toggleFavorite } = useFavoritesStore();

  useEffect(() => {
    const target = actionsTriggerRef.current;
    if (!target || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyMobileBar(!entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const colorParam = params.get("color");
    if (!colorParam) return;

    const match = product.variants?.find(
      (v) => v.color && slugify(v.color) === colorParam,
    );
    const fallbackColor =
      match?.color ||
      product.colors?.find((c) => slugify(c) === colorParam) ||
      siblingProducts.find(
        (s) => s.colors?.[0] && slugify(s.colors[0]) === colorParam,
      )?.colors?.[0] ||
      null;

    const timer = setTimeout(() => {
      if (match) {
        setSelectedVariant(match);
        if (match.sizeLabel) setSelectedSize(match.sizeLabel);
        if (match.dimensionLabel) setSelectedDimension(match.dimensionLabel);
      }
      if (fallbackColor) {
        setSelectedColor(fallbackColor);
        setSelectedImageIndex(0);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [product.variants, product.colors, siblingProducts]);

  const galleryImages = useMemo(() => {
    const list: ProductImage[] = [...(product.images || [])];
    siblingProducts.forEach((sibling) => {
      sibling.images?.forEach((img) => {
        const exists = list.some((item) => item.url === img.url);
        if (!exists) {
          const siblingColorFromField = sibling.colors?.[0];
          const dashIdx = sibling.name.lastIndexOf(" - ");
          const siblingColorFromName =
            dashIdx !== -1
              ? sibling.name.substring(dashIdx + 3).trim()
              : sibling.name.trim();
          const siblingColor = siblingColorFromField || siblingColorFromName;

          list.push({
            id: sibling.id,
            url: img.url,
            publicId: sibling.id,
            color: siblingColor,
            productId: sibling.id,
            variantId: null,
            createdAt: new Date(),
          });
        }
      });
    });
    return list;
  }, [product.images, siblingProducts]);

  const filteredImages = useMemo(() => {
    if (!selectedColor) return galleryImages;
    const targetColor = selectedColor.toLowerCase().trim();
    const matchingVariantIds = new Set(
      (product.variants || [])
        .filter((v) => v.color?.toLowerCase().trim() === targetColor)
        .map((v) => v.id),
    );
    const filtered = galleryImages.filter(
      (img) =>
        (img.variantId && matchingVariantIds.has(img.variantId)) ||
        img.color?.toLowerCase().trim() === targetColor,
    );
    return filtered.length > 0 ? filtered : galleryImages;
  }, [galleryImages, selectedColor, product.variants]);

  const findImageIndexForColor = useCallback(
    (colorName: string): number => {
      if (!galleryImages.length || !colorName) return -1;
      const normalizedColor = colorName.toLowerCase().trim();

      const exactIndex = galleryImages.findIndex(
        (img) => img.color?.toLowerCase().trim() === normalizedColor,
      );
      if (exactIndex !== -1) return exactIndex;

      const slugColor = normalizedColor.replace(/\s+/g, "-");
      const urlIndex = galleryImages.findIndex((img) =>
        img.url.toLowerCase().includes(slugColor),
      );
      if (urlIndex !== -1) return urlIndex;

      return -1;
    },
    [galleryImages],
  );

  const findMatchingVariant = useCallback(
    (
      targetColor: string | null,
      targetSize: string | null,
      targetDimension: string | null,
    ): ProductVariantItem | null => {
      if (!product.variants?.length) return null;

      const candidates = product.variants;

      let match = candidates.find(
        (v) =>
          (targetColor
            ? v.color?.toLowerCase().trim() === targetColor.toLowerCase().trim()
            : true) &&
          (targetSize ? v.sizeLabel === targetSize : true) &&
          (targetDimension ? v.dimensionLabel === targetDimension : true),
      );

      if (!match && targetColor && targetSize) {
        match = candidates.find(
          (v) =>
            v.color?.toLowerCase().trim() ===
              targetColor.toLowerCase().trim() && v.sizeLabel === targetSize,
        );
      }

      if (!match && targetColor && targetDimension) {
        match = candidates.find(
          (v) =>
            v.color?.toLowerCase().trim() ===
              targetColor.toLowerCase().trim() &&
            v.dimensionLabel === targetDimension,
        );
      }

      if (!match && targetColor) {
        match = candidates.find(
          (v) =>
            v.color?.toLowerCase().trim() === targetColor.toLowerCase().trim(),
        );
      }

      if (!match && targetSize) {
        match = candidates.find((v) => v.sizeLabel === targetSize);
      }

      return match || candidates[0];
    },
    [product.variants],
  );

  const handleOpenDrawer = (type: "color" | "size") => {
    setDrawerType(type);
    setIsDrawerOpen(true);
  };

  const handleSelectColor = (color: string) => {
    setSelectedColor(color);

    const nextVariant = findMatchingVariant(
      color,
      selectedSize,
      selectedDimension,
    );
    if (nextVariant) {
      setSelectedVariant(nextVariant);
      if (nextVariant.sizeLabel) setSelectedSize(nextVariant.sizeLabel);
      if (nextVariant.dimensionLabel)
        setSelectedDimension(nextVariant.dimensionLabel);
    }

    setSelectedImageIndex(0);
    if (typeof window !== "undefined") {
      const currentPath = window.location.pathname;
      window.history.replaceState(
        { color },
        "",
        `${currentPath}?color=${slugify(color)}`,
      );
    }
  };

  const handleSelectSize = (size: string) => {
    setSelectedSize(size);

    const nextVariant = findMatchingVariant(
      selectedColor,
      size,
      selectedDimension,
    );
    if (nextVariant) {
      setSelectedVariant(nextVariant);
      if (nextVariant.color) {
        setSelectedColor(nextVariant.color);
        const imgIndex = findImageIndexForColor(nextVariant.color);
        if (imgIndex !== -1) setSelectedImageIndex(imgIndex);
      }
    }
  };

  const handleSelectDimension = (dimension: string) => {
    setSelectedDimension(dimension);

    const nextVariant = findMatchingVariant(
      selectedColor,
      selectedSize,
      dimension,
    );
    if (nextVariant) {
      setSelectedVariant(nextVariant);
      if (nextVariant.color) {
        setSelectedColor(nextVariant.color);
        const imgIndex = findImageIndexForColor(nextVariant.color);
        if (imgIndex !== -1) setSelectedImageIndex(imgIndex);
      }
    }
  };

  const handleImageSelect = (index: number) => {
    setSelectedImageIndex(index);
    const imgColor = filteredImages[index]?.color;
    if (imgColor && imgColor.toLowerCase() !== selectedColor?.toLowerCase()) {
      setSelectedColor(imgColor);
      const matchingVariant = findMatchingVariant(
        imgColor,
        selectedSize,
        selectedDimension,
      );
      if (matchingVariant) {
        setSelectedVariant(matchingVariant);
      }
    }
  };

  const basePrice = selectedVariant?.price ?? product.price;
  const finalPrice = getDiscountedPrice(basePrice, product.discount);
  const displayProductName = useMemo(
    () =>
      getCommercialProductName(selectedVariant?.name || product.name, {
        color:
          selectedColor ||
          selectedVariant?.color ||
          (product.colors?.length === 1 ? product.colors[0] : null),
        appendColorIfMissing: Boolean(
          selectedColor ||
            selectedVariant?.color ||
            product.colors?.length === 1,
        ),
      }),
    [selectedVariant?.name, selectedVariant?.color, product.name, product.colors, selectedColor],
  );
  const isFav = mounted ? isFavorite(product.id) : false;
  const inCart = mounted ? isInCart(product.id, selectedVariant?.id || product.variants?.[0]?.id) : false;

  const handleAddToCart = () => {
    const activeColorName = selectedColor || selectedVariant?.color || "";
    const variantImage =
      filteredImages[selectedImageIndex]?.url || product.images?.[0]?.url || "";

    addToCart({
      id: product.id,
      name: displayProductName,
      price: finalPrice,
      quantity: quantity,
      image: variantImage,
      variantId: selectedVariant?.id || product.variants?.[0]?.id,
      sku: selectedVariant?.sku || product.sku || "N/A",
      variantName: activeColorName || "Estándar",
      dimensions: selectedVariant?.dimensions
        ? `${selectedVariant.dimensions.height}x${selectedVariant.dimensions.width}x${selectedVariant.dimensions.depth}cm`
        : selectedSize || "Estándar",
      materials: product.materials?.join(", ") || "Tapizado / Madera",
      category: product.category ?? undefined,
      subcategory: product.subcategory ?? undefined,
    });

    toast.success("¡Producto añadido al carrito con éxito!");
  };

  const handleToggleFav = () => {
    toggleFavorite({
      id: product.id,
      name: displayProductName,
      image: product.images?.[0]?.url || "",
      price: finalPrice,
      category: product.category ?? undefined,
      subcategory: product.subcategory ?? undefined,
    });
  };

  return (
    <div className="space-y-12 animate-fade-in-up">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-4 lg:items-start">
        <div className="order-1 lg:col-span-7 lg:col-start-1 lg:row-start-1">
          <ProductGallery
            productName={displayProductName}
            images={filteredImages}
            selectedImage={selectedImageIndex}
            onImageSelect={handleImageSelect}
            isFav={isFav}
            onToggleFav={handleToggleFav}
          />
        </div>
        <div className="order-2 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-24 h-fit space-y-6">
          <ProductInfo product={product} selectedVariant={selectedVariant} />

          <ProductVariantSelector
            variants={product.variants || []}
            selectedVariant={selectedVariant}
            productImages={galleryImages}
            siblingProducts={siblingProducts}
            selectedColor={selectedColor}
            selectedSize={selectedSize}
            selectedDimension={selectedDimension}
            onOpenDrawer={handleOpenDrawer}
            onSelectColor={handleSelectColor}
            onSelectSize={handleSelectSize}
            dbColors={dbColors}
          />

          <div ref={actionsTriggerRef}>
            <ProductActions
              productId={product.id}
              variantId={selectedVariant?.id || product.variants?.[0]?.id}
              image={filteredImages[selectedImageIndex]?.url || product.images?.[0]?.url || ""}
              category={product.category ?? undefined}
              subcategory={product.subcategory ?? undefined}
              productName={displayProductName}
              sku={selectedVariant?.sku || product.sku}
              color={selectedColor || selectedVariant?.color || ""}
              size={selectedSize || selectedVariant?.sizeLabel || ""}
              quantity={quantity}
              setQuantity={setQuantity}
              onAddToCart={handleAddToCart}
              isInCart={inCart}
              isFav={isFav}
              onToggleFav={handleToggleFav}
              price={basePrice}
              finalPrice={finalPrice}
              discount={product.discount}
              deliveryDays={product.deliveryDays}
              dimensions={selectedVariant?.dimensions ?? undefined}
              materials={product.materials as string[]}
              careInstructions={product.careInstructions ?? undefined}
            />
          </div>
        </div>
        <div className="order-3 lg:col-span-7 lg:col-start-1 lg:row-start-2">
          <ProductDetailsContent
            product={product}
            selectedVariant={selectedVariant}
            selectedColor={selectedColor}
            selectedSize={selectedSize}
          />
        </div>
      </div>

      <VariantDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        drawerType={drawerType}
        productName={displayProductName}
        productImages={galleryImages}
        price={basePrice}
        finalPrice={finalPrice}
        discount={product.discount}
        sku={selectedVariant?.sku || product.sku}
        variants={product.variants || []}
        selectedVariant={selectedVariant}
        siblingProducts={siblingProducts}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        selectedDimension={selectedDimension}
        onSelectColor={handleSelectColor}
        onSelectSize={handleSelectSize}
        onSelectDimension={handleSelectDimension}
        dbColors={dbColors}
      />
      <RelatedProductsSection relatedProducts={relatedProducts} />
      <RecentlyViewed currentProduct={product} />

      {showStickyMobileBar && (
        <div className="lg:hidden fixed bottom-4 left-3 right-22 z-40 rounded-2xl bg-white/95 dark:bg-[#0c0c0c]/95 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 shadow-xl flex items-center justify-between gap-2.5">
          <div className="min-w-0">
            <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
              {displayProductName}
            </p>
            <p className="text-lg font-semibold text-zinc-900 dark:text-white leading-tight">
              ${formatPriceEC(finalPrice)}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={inCart ? undefined : handleAddToCart}
              disabled={inCart}
              className={`h-10 px-4 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                inCart
                  ? "bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                  : "bg-[#141414] text-white dark:bg-white dark:text-zinc-950 active:scale-95"
              }`}
            >
              {inCart ? "En la cesta" : "Añadir"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
