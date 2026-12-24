"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { SafeImage as Image } from "@/components/ui/SafeImage";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

const emptySubscribe = () => () => {};

interface GalleryImageItem {
  id?: string;
  url: string;
  color?: string | null;
  variantId?: string | null;
}

interface ProductGalleryProps {
  productName: string;
  images: GalleryImageItem[];
  selectedImage: number;
  onImageSelect: (index: number) => void;
  isFav: boolean;
  onToggleFav: () => void;
}

export function ProductGallery({
  productName,
  images,
  selectedImage,
  onImageSelect,
}: ProductGalleryProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomImagesRef, setZoomImagesRef] = useState<GalleryImageItem[] | null>(
    null,
  );
  const [zoomIndex, setZoomIndex] = useState(selectedImage);
  const [mobileSlide, setMobileSlide] = useState(0);
  const [watermarkResult, setWatermarkResult] = useState<{
    src: string;
    watermarked: string;
    failed: boolean;
  } | null>(null);
  const objectUrlRef = useRef<string>("");
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const primaryImage = images[selectedImage]?.url || images[0]?.url || "";
  const isZoomOpen = isZoomed && zoomImagesRef === images;
  const activeZoomUrl = images[zoomIndex]?.url || primaryImage;
  const watermarkedSrc =
    watermarkResult?.src === activeZoomUrl ? watermarkResult.watermarked : "";
  const watermarkFailed =
    watermarkResult?.src === activeZoomUrl ? watermarkResult.failed : false;

  useEffect(() => {
    if (mobileTrackRef.current) {
      mobileTrackRef.current.scrollLeft = 0;
    }
  }, [images]);

  useEffect(() => {
    if (isZoomOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isZoomOpen]);

  useEffect(() => {
    if (!isZoomOpen || !activeZoomUrl) return;

    const imgSrc = activeZoomUrl;
    const logoSrc = "/assets/images/logoA.webp";

    let cancelled = false;

    const productImg = new window.Image();
    productImg.crossOrigin = "anonymous";

    productImg.onload = () => {
      if (cancelled) return;
      const logoImg = new window.Image();

      logoImg.onload = () => {
        if (cancelled) return;
        try {
          const canvas = document.createElement("canvas");
          canvas.width = productImg.naturalWidth;
          canvas.height = productImg.naturalHeight;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            setWatermarkResult({ src: imgSrc, watermarked: "", failed: true });
            return;
          }

          ctx.drawImage(productImg, 0, 0);
          const logoW = Math.min(240, Math.max(120, canvas.width * 0.18));
          const logoH = (logoImg.naturalHeight / logoImg.naturalWidth) * logoW;
          const margin = Math.round(canvas.width * 0.025);

          ctx.save();
          ctx.globalAlpha = 0.38;
          ctx.drawImage(
            logoImg,
            canvas.width - logoW - margin,
            canvas.height - logoH - margin,
            logoW,
            logoH,
          );
          ctx.restore();

          canvas.toBlob(
            (blob) => {
              if (!blob || cancelled) return;
              if (objectUrlRef.current)
                URL.revokeObjectURL(objectUrlRef.current);
              const url = URL.createObjectURL(blob);
              objectUrlRef.current = url;
              setWatermarkResult({
                src: imgSrc,
                watermarked: url,
                failed: false,
              });
            },
            "image/jpeg",
            0.92,
          );
        } catch {
          setWatermarkResult({ src: imgSrc, watermarked: "", failed: true });
        }
      };

      logoImg.onerror = () => {
        if (!cancelled) {
          setWatermarkResult({ src: imgSrc, watermarked: "", failed: true });
        }
      };
      logoImg.src = logoSrc;
    };

    productImg.onerror = () => {
      if (!cancelled) {
        setWatermarkResult({ src: imgSrc, watermarked: "", failed: true });
      }
    };

    productImg.src = imgSrc;

    return () => {
      cancelled = true;
    };
  }, [isZoomOpen, activeZoomUrl]);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    };
  }, []);

  const handleOpenZoom = (index: number) => {
    onImageSelect(index);
    setZoomIndex(index);
    setZoomImagesRef(images);
    setIsZoomed(true);
  };

  const safeMobileSlide =
    images.length > 0 ? Math.min(mobileSlide, images.length - 1) : 0;
  const mainHero = images[selectedImage] || images[0];
  const pair1 = images.slice(1, 3);
  const fullWidth2 = images[3];
  const pair2 = images.slice(4, 6);
  const remainingImages = images.slice(6);

  return (
    <>
      {images.length > 0 && (
        <div className="lg:hidden relative w-full">
          <div
            ref={mobileTrackRef}
            onScroll={(e) => {
              const el = e.currentTarget;
              if (el.clientWidth > 0) {
                const idx = Math.round(el.scrollLeft / el.clientWidth);
                setMobileSlide(idx);
              }
            }}
            className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {images.map((img, idx) => (
              <div
                key={img.id || idx}
                onClick={() => handleOpenZoom(idx)}
                className="relative w-full shrink-0 snap-center aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 cursor-zoom-in"
              >
                <Image
                  src={img.url}
                  alt={`${productName} vista ${idx + 1}`}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1023px) 92vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {images.length > 1 && (
            <div className="flex items-center justify-between px-1 pt-1">
              <div className="flex items-center gap-1.5">
                {images.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      safeMobileSlide === idx
                        ? "w-5 bg-[#4A3728] dark:bg-[#D4B896]"
                        : "w-1.5 bg-zinc-300 dark:bg-zinc-700"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {safeMobileSlide + 1} / {images.length}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="hidden lg:flex flex-col gap-2.5 md:gap-3 w-full">
        {mainHero && (
          <div
            onClick={() => handleOpenZoom(selectedImage)}
            className="relative aspect-[4/3] md:aspect-[16/11] w-full rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 cursor-zoom-in group shadow-sm transition-all hover:border-zinc-300 dark:hover:border-zinc-700"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={mainHero.url}
                initial={{ opacity: 0.35 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
                className="w-full h-full relative"
              >
                <Image
                  src={mainHero.url}
                  alt={productName}
                  fill
                  sizes="(max-width: 1023px) 92vw, 55vw"
                  className="object-cover group-hover:scale-103 transition-transform duration-500"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {pair1.length > 0 && (
          <div className="grid grid-cols-2 gap-2.5 md:gap-3">
            {pair1.map((img, i) => {
              const actualIndex = i + 1;
              return (
                <div
                  key={img.id || actualIndex}
                  onClick={() => handleOpenZoom(actualIndex)}
                  className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 cursor-zoom-in group shadow-sm transition-all hover:border-zinc-300 dark:hover:border-zinc-700"
                >
                  <Image
                    src={img.url}
                    alt={`${productName} vista ${actualIndex + 1}`}
                    fill
                    sizes="(max-width: 1023px) 45vw, 28vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              );
            })}
          </div>
        )}

        {fullWidth2 && (
          <div
            onClick={() => handleOpenZoom(3)}
            className="relative aspect-[4/3] md:aspect-[16/11] w-full rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 cursor-zoom-in group shadow-sm transition-all hover:border-zinc-300 dark:hover:border-zinc-700"
          >
            <Image
              src={fullWidth2.url}
              alt={`${productName} vista 4`}
              fill
              sizes="(max-width: 1023px) 92vw, 55vw"
              className="object-cover group-hover:scale-103 transition-transform duration-500"
            />
          </div>
        )}

        {pair2.length > 0 && (
          <div className="grid grid-cols-2 gap-2.5 md:gap-3">
            {pair2.map((img, i) => {
              const actualIndex = i + 4;
              return (
                <div
                  key={img.id || actualIndex}
                  onClick={() => handleOpenZoom(actualIndex)}
                  className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 cursor-zoom-in group shadow-sm transition-all hover:border-zinc-300 dark:hover:border-zinc-700"
                >
                  <Image
                    src={img.url}
                    alt={`${productName} vista ${actualIndex + 1}`}
                    fill
                    sizes="(max-width: 1023px) 45vw, 28vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              );
            })}
          </div>
        )}

        {remainingImages.length > 0 && (
          <div className="grid grid-cols-2 gap-2.5 md:gap-3">
            {remainingImages.map((img, i) => {
              const actualIndex = i + 6;
              return (
                <div
                  key={img.id || actualIndex}
                  onClick={() => handleOpenZoom(actualIndex)}
                  className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800 cursor-zoom-in group shadow-sm transition-all hover:border-zinc-300 dark:hover:border-zinc-700"
                >
                  <Image
                    src={img.url}
                    alt={`${productName} vista ${actualIndex + 1}`}
                    fill
                    sizes="(max-width: 1023px) 45vw, 28vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {isMounted &&
        createPortal(
          <AnimatePresence>
            {isZoomOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
                onClick={() => setIsZoomed(false)}
              >
                <button
                  type="button"
                  className="absolute top-5 right-5 text-white p-3 hover:opacity-70 z-[10000] bg-white/10 rounded-full backdrop-blur-sm transition-all hover:bg-white/20"
                  onClick={() => setIsZoomed(false)}
                  aria-label="Cerrar vista ampliada"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>

                <div
                  className="relative w-full max-w-6xl h-full flex items-center justify-center px-4 md:px-20"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="relative inline-flex items-center justify-center max-w-full max-h-[85vh]">
                    {/* Blob URL generated dynamically on canvas for watermarked zoom */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        watermarkedSrc || activeZoomUrl
                      }
                      alt={productName}
                      className="block max-w-full object-contain"
                      style={{ maxHeight: "82vh" }}
                    />

                    {watermarkFailed && (
                      <div className="absolute bottom-4 right-4 z-50 pointer-events-none select-none px-3 py-2 rounded-md bg-white/90 backdrop-blur-sm shadow-md border border-gray-200">
                        <Image
                          src="/assets/images/logoA.webp"
                          alt="logo Maldonado Furniture"
                          width={100}
                          height={32}
                          unoptimized
                          className="object-contain"
                        />
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3.5 rounded-full backdrop-blur-sm transition-all hover:scale-110 shadow-xl"
                    onClick={(e) => {
                      e.stopPropagation();
                      const next =
                        zoomIndex === 0 ? images.length - 1 : zoomIndex - 1;
                      setZoomIndex(next);
                      onImageSelect(next);
                    }}
                    aria-label="Imagen anterior"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>

                  <button
                    type="button"
                    className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3.5 rounded-full backdrop-blur-sm transition-all hover:scale-110 shadow-xl"
                    onClick={(e) => {
                      e.stopPropagation();
                      const next =
                        zoomIndex === images.length - 1 ? 0 : zoomIndex + 1;
                      setZoomIndex(next);
                      onImageSelect(next);
                    }}
                    aria-label="Imagen siguiente"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 overflow-x-auto max-w-full p-2 custom-scrollbar">
                  {images.map((img, i) => (
                    <button
                      key={img.id || i}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setZoomIndex(i);
                        onImageSelect(i);
                      }}
                      className={`relative w-14 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                        zoomIndex === i
                          ? "border-amber-400 scale-110 shadow-lg"
                          : "border-transparent opacity-50 hover:opacity-100 hover:border-white/50"
                      }`}
                    >
                      <Image
                        src={img.url}
                        alt={`Vista miniatura ${i + 1}`}
                        fill
                        sizes="56px"
                        className="object-cover bg-white"
                      />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
