"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, ZoomOut } from "lucide-react";
import type { Proyecto } from "@/utils/proyectos";
import { Close } from "@/utils/icons/layout";
import { ChevronLeft, ChevronRight } from "@/utils/icons/navigation";
import { Whatsapp } from "@/utils/icons/social";
import cloudinaryLoader from "@/cloudinaryLoader";

interface ProjectLightboxProps {
  project: Proyecto | null;
  onClose: () => void;
  projectsList?: Proyecto[];
  onSelectProject?: (project: Proyecto) => void;
  onQuote?: (project: Proyecto) => void;
  quoteLabel?: string;
}

function getUniqueImages(project: Proyecto): string[] {
  return Array.from(new Set([project.mainImg, ...project.gallery]));
}

export function ProjectLightbox({
  project,
  onClose,
  projectsList,
  onSelectProject,
  onQuote,
  quoteLabel = "Cotizar diseño similar",
}: ProjectLightboxProps) {
  const [currentImgIdx, setCurrentImgIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");
  const [prevProjectId, setPrevProjectId] = useState<number | null>(
    project?.id ?? null,
  );

  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const wasOpenRef = useRef(false);

  if ((project?.id ?? null) !== prevProjectId) {
    setPrevProjectId(project?.id ?? null);
    setCurrentImgIdx(0);
    setIsZoomed(false);
    setZoomOrigin("50% 50%");
  }

  useEffect(() => {
    if (project && !wasOpenRef.current) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      wasOpenRef.current = true;
    } else if (!project && wasOpenRef.current) {
      wasOpenRef.current = false;
      const toRestore = lastFocusedRef.current;
      if (toRestore && typeof toRestore.focus === "function") {
        requestAnimationFrame(() => toRestore.focus());
      }
    }
  }, [project]);

  const allImages = useMemo(
    () => (project ? getUniqueImages(project) : []),
    [project],
  );

  const safeIdx =
    allImages.length > 0 ? Math.min(currentImgIdx, allImages.length - 1) : 0;

  const projectIdx = useMemo(() => {
    if (!project || !projectsList) return -1;
    return projectsList.findIndex((p) => p.id === project.id);
  }, [project, projectsList]);

  const canSwitchProjects = Boolean(
    projectsList && projectsList.length > 1 && onSelectProject && projectIdx >= 0,
  );

  const nextImg = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (allImages.length > 1) {
        setIsZoomed(false);
        setZoomOrigin("50% 50%");
        setCurrentImgIdx((prev) => (prev + 1) % allImages.length);
      }
    },
    [allImages.length],
  );

  const prevImg = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (allImages.length > 1) {
        setIsZoomed(false);
        setZoomOrigin("50% 50%");
        setCurrentImgIdx(
          (prev) => (prev - 1 + allImages.length) % allImages.length,
        );
      }
    },
    [allImages.length],
  );

  const goToAdjacentProject = useCallback(
    (delta: number) => {
      if (!canSwitchProjects || !projectsList || !onSelectProject) return;
      const nextIdx =
        (projectIdx + delta + projectsList.length) % projectsList.length;
      setIsZoomed(false);
      setZoomOrigin("50% 50%");
      setCurrentImgIdx(0);
      onSelectProject(projectsList[nextIdx]);
    },
    [canSwitchProjects, projectsList, onSelectProject, projectIdx],
  );

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isZoomed) {
          setIsZoomed(false);
          setZoomOrigin("50% 50%");
        } else {
          onClose();
        }
      }
      if (e.key === "ArrowRight") nextImg();
      if (e.key === "ArrowLeft") prevImg();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, isZoomed, nextImg, prevImg, onClose]);

  useEffect(() => {
    if (!project || allImages.length <= 1) return;
    const preloadIndices = [
      (safeIdx + 1) % allImages.length,
      (safeIdx - 1 + allImages.length) % allImages.length,
    ];
    preloadIndices.forEach((idx) => {
      const pre = new window.Image();
      pre.src = cloudinaryLoader({ src: allImages[idx], width: 1600 });
    });
  }, [project, allImages, safeIdx]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isZoomed) return;
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isZoomed || touchStartXRef.current === null || allImages.length <= 1) {
      return;
    }
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) < 45) return;
    if (deltaX < 0) nextImg();
    else prevImg();
  };

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!isZoomed) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setZoomOrigin(`${x}% ${y}%`);
      setIsZoomed(true);
    } else {
      setIsZoomed(false);
      setZoomOrigin("50% 50%");
    }
  };

  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin(`${x}% ${y}%`);
  };

  const handleDefaultQuote = (proy: Proyecto) => {
    if (onQuote) {
      onQuote(proy);
      return;
    }
    const message = `Hola Muebles Maldonado, vi el proyecto "${proy.title}" (${proy.category}) en su galería y me gustaría cotizar un diseño similar a medida.`;
    window.open(
      `https://wa.me/593959504842?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  const activeModalSrc = allImages[safeIdx]
    ? cloudinaryLoader({ src: allImages[safeIdx], width: 1600 })
    : "";

  const activeRawSrc = allImages[safeIdx] ?? "";

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${project.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-100 bg-black/95 flex flex-col lg:flex-row overflow-hidden"
        >
          {/* Mobile top header */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex lg:hidden items-center justify-between gap-3 px-4 py-3 bg-zinc-950/90 border-b border-white/10 shrink-0"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-[#D4B896]">
                <span>{project.category}</span>
                <span className="text-zinc-500 tabular-nums">
                  {safeIdx + 1} / {allImages.length}
                </span>
              </div>
              <h3 className="text-white text-sm font-medium truncate">
                {project.title}
              </h3>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsZoomed((z) => !z);
                  setZoomOrigin("50% 50%");
                }}
                aria-label={isZoomed ? "Alejar imagen" : "Acercar imagen"}
                className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                {isZoomed ? (
                  <ZoomOut className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar galería del proyecto"
                className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <Close className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Main image stage */}
          <div
            onClick={onClose}
            className="relative flex-1 min-h-0 flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-hidden"
          >
            {/* Subtle ambient blurred backdrop */}
            {activeRawSrc && (
              <>
                <Image
                  src={activeRawSrc}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="320px"
                  className="object-cover scale-110 blur-3xl opacity-22 pointer-events-none select-none"
                />
                <div className="absolute inset-0 bg-black/45 pointer-events-none" />
              </>
            )}

            {/* Desktop subtle zoom button on stage */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed((z) => !z);
                setZoomOrigin("50% 50%");
              }}
              aria-label={isZoomed ? "Alejar imagen" : "Acercar imagen"}
              className="hidden lg:inline-flex items-center gap-1.5 absolute top-5 right-5 z-20 px-3 py-2 rounded-full bg-black/55 hover:bg-black/75 border border-white/10 text-white/90 text-xs font-medium backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isZoomed ? (
                <>
                  <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Alejar</span>
                </>
              ) : (
                <>
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Zoom</span>
                </>
              )}
            </button>

            {/* Photo prev/next arrows near the photo stage */}
            {allImages.length > 1 && !isZoomed && (
              <>
                <button
                  type="button"
                  onClick={prevImg}
                  aria-label="Imagen anterior del proyecto"
                  className="absolute left-2 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-black/55 hover:bg-black/80 border border-white/15 text-white backdrop-blur-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextImg}
                  aria-label="Imagen siguiente del proyecto"
                  className="absolute right-2 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-black/55 hover:bg-black/80 border border-white/15 text-white backdrop-blur-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </button>
              </>
            )}

            {/* Image wrapper */}
            <div
              onClick={handleImageClick}
              onMouseMove={handleImageMouseMove}
              onContextMenu={(e) => e.preventDefault()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className={`relative z-10 overflow-hidden rounded-lg shadow-2xl touch-pan-y ${
                isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
              }`}
            >
              <motion.img
                key={`${project.id}-${safeIdx}`}
                initial={{ opacity: 0.35 }}
                animate={{
                  opacity: 1,
                  scale: isZoomed ? 1.85 : 1,
                }}
                transition={{ duration: 0.22 }}
                style={{ transformOrigin: zoomOrigin }}
                src={activeModalSrc}
                alt={`${project.title} - Foto ${safeIdx + 1}`}
                className="block max-h-[68dvh] sm:max-h-[72dvh] lg:max-h-[90vh] max-w-[calc(100vw-1rem)] sm:max-w-[calc(100vw-2rem)] lg:max-w-full w-auto h-auto object-contain select-none"
                draggable={false}
              />

              {/* Plain corner watermark using logoA.webp */}
              <div
                className={`absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 pointer-events-none select-none flex flex-col items-end ${
                  isZoomed ? "hidden" : ""
                }`}
              >
                <div className="relative w-20 sm:w-24 lg:w-28 aspect-[400/113]">
                  <Image
                    src="/assets/images/logoA.webp"
                    alt=""
                    fill
                    unoptimized
                    className="object-contain object-right"
                    draggable={false}
                  />
                </div>
                <span className="text-zinc-900 text-[10px] sm:text-[11px] font-semibold tracking-wide leading-none mt-0.5">
                  +593 95 950 4842
                </span>
              </div>
            </div>
          </div>

          {/* Desktop sidebar panel */}
          <aside
            onClick={(e) => e.stopPropagation()}
            className="hidden lg:flex w-[320px] xl:w-[340px] shrink-0 bg-zinc-950/95 border-l border-white/10 flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D4B896]">
                    {project.category}
                  </span>
                  <h3 className="text-white font-medium text-xl leading-snug mt-1">
                    {project.title}
                  </h3>
                  {canSwitchProjects && projectsList && (
                    <p className="text-zinc-400 text-xs mt-1.5 tabular-nums">
                      Proyecto {projectIdx + 1} de {projectsList.length}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar galería del proyecto"
                  className="shrink-0 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Close className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="border-t border-white/10 pt-5 space-y-3">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-zinc-400">
                  <span>Fotos</span>
                  <span className="tabular-nums text-zinc-200 font-medium">
                    {safeIdx + 1} / {allImages.length}
                  </span>
                </div>

                {allImages.length > 1 && (
                  <div className="grid grid-cols-3 xl:grid-cols-4 gap-2">
                    {allImages.map((imgUrl, idx) => (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => {
                          setIsZoomed(false);
                          setZoomOrigin("50% 50%");
                          setCurrentImgIdx(idx);
                        }}
                        aria-label={`Ver foto ${idx + 1}`}
                        className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B896] ${
                          safeIdx === idx
                            ? "border-[#D4B896] opacity-100"
                            : "border-transparent opacity-55 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={imgUrl}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                <p className="text-[11px] text-zinc-500 pt-1">
                  Clic en la foto para acercar · Flechas ← → para navegar · Esc
                  para cerrar
                </p>
              </div>
            </div>

            <div className="border-t border-white/10 pt-5 mt-6 space-y-3">
              <button
                type="button"
                onClick={() => handleDefaultQuote(project)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#166534] hover:bg-[#14532d] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]"
              >
                <Whatsapp className="w-4 h-4" aria-hidden="true" />
                <span>{quoteLabel}</span>
              </button>

              {canSwitchProjects && (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => goToAdjacentProject(-1)}
                    aria-label="Ver proyecto anterior"
                    className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-full bg-white/8 hover:bg-white/16 border border-white/10 text-zinc-200 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Anterior</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToAdjacentProject(1)}
                    aria-label="Ver proyecto siguiente"
                    className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-full bg-white/8 hover:bg-white/16 border border-white/10 text-zinc-200 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Siguiente</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </aside>

          {/* Mobile compact footer */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex lg:hidden flex-col gap-2.5 px-4 py-3 bg-zinc-950/95 border-t border-white/10 shrink-0"
          >
            {allImages.length > 1 && (
              <div className="flex items-center justify-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {allImages.map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => {
                      setIsZoomed(false);
                      setZoomOrigin("50% 50%");
                      setCurrentImgIdx(idx);
                    }}
                    aria-label={`Ver foto ${idx + 1}`}
                    className={`relative w-11 h-11 rounded-md overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                      safeIdx === idx
                        ? "border-[#D4B896] opacity-100"
                        : "border-transparent opacity-50 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={imgUrl}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2">
              {canSwitchProjects && (
                <button
                  type="button"
                  onClick={() => goToAdjacentProject(-1)}
                  aria-label="Ver proyecto anterior"
                  className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white shrink-0 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={() => handleDefaultQuote(project)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#166534] hover:bg-[#14532d] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-lg cursor-pointer"
              >
                <Whatsapp className="w-4 h-4" aria-hidden="true" />
                <span className="truncate">{quoteLabel}</span>
              </button>

              {canSwitchProjects && (
                <button
                  type="button"
                  onClick={() => goToAdjacentProject(1)}
                  aria-label="Ver proyecto siguiente"
                  className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white shrink-0 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
