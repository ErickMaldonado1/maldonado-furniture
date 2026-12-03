"use client";
import { useEffect, useState, useCallback, useMemo } from "react";
import { m, LazyMotion, domMax, PanInfo } from "framer-motion";
import ProductCard from "@/components/shop/product/ProductCard";
import Link from "next/link";
import { SliderButton } from "../ui/SliderButton";
import { ArrowRight } from "@/utils/icons/navigation";
import { ProductWithRelations } from "@/types/product-service";
import { shuffleArray } from "@/utils/shuffle";

interface Props {
  products: ProductWithRelations[];
  title: string;
  categorySlug: string;
  tinted?: boolean;
}

export default function CategoryCarousel({
  products: initialProducts,
  title,
  categorySlug,
  tinted = false,
}: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [products, setProducts] = useState<ProductWithRelations[]>([]);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    setProducts(shuffleArray(initialProducts).slice(0, 8));
  }, [initialProducts]);

  const words = title.split(" ");
  const lastWord = words.pop();
  const firstPart = words.join(" ");
  const maxIndex = useMemo(() => {
    return Math.max(0, products.length - visibleCount);
  }, [products.length, visibleCount]);

  const shouldShowControls = products.length > visibleCount;

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 768) setVisibleCount(2);
      else if (window.innerWidth < 1024) setVisibleCount(3);
      else setVisibleCount(4);
    };

    let timeoutId: NodeJS.Timeout;
    const debouncedUpdateCount = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(updateCount, 150);
    };

    updateCount();
    window.addEventListener("resize", debouncedUpdateCount);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", debouncedUpdateCount);
    };
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const threshold = 50;
    const velocityThreshold = 500;

    if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
      handleNext();
    } else if (
      info.offset.x > threshold ||
      info.velocity.x > velocityThreshold
    ) {
      handlePrev();
    }
  };

  useEffect(() => {
    if (isPaused || !shouldShowControls) return;
    const interval = setInterval(handleNext, 6000);
    return () => clearInterval(interval);
  }, [handleNext, isPaused, shouldShowControls]);

  if (products.length === 0) return null;

  return (
    <section
      className={`py-8 md:py-14 transition-colors duration-500 overflow-hidden ${
        tinted
          ? "bg-[#FAF9F7] dark:bg-[#080808] border-y border-zinc-200/50 dark:border-white/5"
          : "bg-white dark:bg-[#050505]"
      }`}
    >
      <div className="max-w-360 mx-auto px-4 sm:px-6 text-center sm:text-left">
        <div className="flex items-center justify-between mb-6 md:mb-10 border-b border-zinc-100 dark:border-zinc-800/50 pb-6">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-none">
            {firstPart}{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037]">
              {lastWord}
            </span>
          </h2>

          <Link
            href={`/${categorySlug}`}
            className="group flex items-center gap-2 text-sm md:text-base text-zinc-900 dark:text-zinc-100 hover:text-[#4A3728] dark:hover:text-[#D4B896] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728] rounded"
            aria-label={`Ver colección de ${categorySlug.replace("-", " ")}`}
          >
            <span className="hidden sm:inline">VER COLECCIÓN</span>
            <span className="sm:hidden mt-0.5">COLECCIÓN</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#4A3728] dark:text-[#D4B896] group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {shouldShowControls && (
            <>
              <div className="absolute left-0 top-0 bottom-0 w-20 z-50 pointer-events-none group/left flex items-center">
                <div className="pointer-events-auto w-full h-full flex items-center">
                  <SliderButton direction="left" onClick={handlePrev} />
                </div>
              </div>
              <div className="absolute right-0 top-0 bottom-0 w-20 z-50 pointer-events-none group/right flex items-center">
                <div className="pointer-events-auto w-full h-full flex items-center">
                  <SliderButton direction="right" onClick={handleNext} />
                </div>
              </div>
            </>
          )}

          <div className="overflow-hidden">
            <LazyMotion features={domMax}>
              <m.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={handleDragEnd}
                animate={{ x: `-${currentIndex * (100 / visibleCount)}%` }}
                transition={{ type: "spring", damping: 30, stiffness: 200 }}
                className="flex -mx-2 md:-mx-4 cursor-grab active:cursor-grabbing"
              >
                {products.map((product: ProductWithRelations, idx: number) => (
                  <div
                    key={product.id}
                    className="flex-none px-1 md:px-2"
                    style={{ width: `${100 / visibleCount}%` }}
                  >
                    <ProductCard product={product} index={idx} />
                  </div>
                ))}
              </m.div>
            </LazyMotion>
          </div>
        </div>
      </div>
    </section>
  );
}
