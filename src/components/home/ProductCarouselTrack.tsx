"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { m, LazyMotion, domMax, PanInfo } from "framer-motion";
import ProductCard from "@/components/shop/product/ProductCard";
import { SliderButton } from "@/components/ui/SliderButton";
import { ProductWithRelations } from "@/types/product-service";

interface ProductCarouselTrackProps {
  products: ProductWithRelations[];
  autoPlayMs?: number;
  keyPrefix?: string;
}

export function ProductCarouselTrack({
  products,
  autoPlayMs = 5500,
  keyPrefix = "carousel",
}: ProductCarouselTrackProps) {
  const [visibleCount, setVisibleCount] = useState(4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const maxIndex = useMemo(
    () => Math.max(0, products.length - visibleCount),
    [products.length, visibleCount],
  );

  const safeIndex = Math.min(currentIndex, maxIndex);
  const shouldShowControls = products.length > visibleCount;

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 480) setVisibleCount(1);
      else if (window.innerWidth < 768) setVisibleCount(2);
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
    if (isPaused || !shouldShowControls || autoPlayMs <= 0) return;
    const interval = setInterval(handleNext, autoPlayMs);
    return () => clearInterval(interval);
  }, [handleNext, isPaused, shouldShowControls, autoPlayMs]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {shouldShowControls && (
        <>
          <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-14 z-40 pointer-events-none flex items-center">
            <div className="pointer-events-auto w-full h-full flex items-center">
              <SliderButton direction="left" onClick={handlePrev} />
            </div>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-14 z-40 pointer-events-none flex items-center justify-end">
            <div className="pointer-events-auto w-full h-full flex items-center justify-end">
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
            dragElastic={0.45}
            onDragEnd={handleDragEnd}
            animate={{ x: `-${safeIndex * (100 / visibleCount)}%` }}
            transition={{ type: "spring", damping: 30, stiffness: 200 }}
            className="flex -mx-1 sm:-mx-2 cursor-grab active:cursor-grabbing"
          >
            {products.map((product, idx) => (
              <div
                key={`${keyPrefix}-${product.id}`}
                className="flex-none px-1 sm:px-2"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <ProductCard product={product} index={idx} />
              </div>
            ))}
          </m.div>
        </LazyMotion>
      </div>
    </div>
  );
}
