"use client";
import React, { useState, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { proyectos, categorias, Proyecto } from "@/utils/proyectos";
import { Close } from "@/utils/icons/layout";
import { Plus } from "@/utils/icons/actions";
import { ChevronLeft, ChevronRight } from "@/utils/icons/navigation";
import { Whatsapp } from "@/utils/icons/social";
import { Images } from "lucide-react";
import Image from "next/image";

export default function ProyectosPage() {
  const [filter, setFilter] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState<Proyecto | null>(null);
  const [currentImgIdx, setCurrentImgIdx] = useState(0);
  const [visibleItems, setVisibleItems] = useState(12);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Todos: proyectos.length };
    proyectos.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const allImages = useMemo(() => {
    if (!selectedProject) return [];
    const combined = [selectedProject.mainImg, ...selectedProject.gallery];
    return Array.from(new Set(combined));
  }, [selectedProject]);

  const filtered = useMemo(() => {
    return filter === "Todos"
      ? proyectos
      : proyectos.filter((p) => p.category === filter);
  }, [filter]);

  const displayedProjects = filtered.slice(0, visibleItems);

  const loadMore = () => setVisibleItems((prev) => prev + 8);

  const handleFilterChange = (cat: string) => {
    setFilter(cat);
    setVisibleItems(12);
  };

  const nextImg = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (allImages.length > 1) {
        setCurrentImgIdx((prev) => (prev + 1) % allImages.length);
      }
    },
    [allImages.length],
  );

  const prevImg = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (allImages.length > 1) {
        setCurrentImgIdx(
          (prev) => (prev - 1 + allImages.length) % allImages.length,
        );
      }
    },
    [allImages.length],
  );

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
      if (e.key === "ArrowRight") nextImg();
      if (e.key === "ArrowLeft") prevImg();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, nextImg, prevImg]);

  const handleQuoteSimilar = (proy: Proyecto) => {
    const message = `Hola Muebles Maldonado, vi el proyecto "${proy.title}" (${proy.category}) en su galería y me gustaría cotizar un diseño similar a medida.`;
    window.open(
      `https://wa.me/593959504842?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  return (
    <main className="mt-20 min-h-screen bg-white dark:bg-[#050505] transition-colors duration-300">
      <section className="pt-8 md:pt-14 pb-8 max-w-360 mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 border-b border-zinc-100 dark:border-zinc-800/50 pb-6 mb-6 md:mb-10">
          <div className="text-center md:text-left space-y-2">
            <span className="label-premium text-[#634E3A] dark:text-[#D4B896] block">
              Experiencia Comprobada · Quito y Valles
            </span>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-none">
              Proyectos{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037] dark:from-[#C4A482] dark:to-[#E0CCA7]">
                Entregados
              </span>
            </h1>
          </div>

          <div
            role="group"
            aria-label="Filtrar proyectos por categoría"
            className="flex flex-wrap justify-center gap-2"
          >
            {categorias.map((cat) => {
              const isSelected = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleFilterChange(cat)}
                  aria-pressed={isSelected}
                  className={`px-4 sm:px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-300 rounded-full border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728] ${
                    isSelected
                      ? "bg-[#4A3728] border-[#4A3728] text-white shadow-md dark:bg-[#D4B896] dark:border-[#D4B896] dark:text-zinc-950"
                      : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-[#4A3728] dark:hover:border-[#D4B896]"
                  }`}
                >
                  {cat}{" "}
                  <span className="opacity-70 tabular-nums">
                    ({categoryCounts[cat] || 0})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-16 max-w-360 mx-auto px-4 sm:px-6">
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((proy, index) => {
              const totalPhotos = Array.from(
                new Set([proy.mainImg, ...proy.gallery]),
              ).length;

              return (
                <motion.button
                  key={proy.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => {
                    setSelectedProject(proy);
                    setCurrentImgIdx(0);
                  }}
                  aria-label={`Ver proyecto ${proy.title} (${totalPhotos} ${totalPhotos === 1 ? "foto" : "fotos"})`}
                  className="group cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728] rounded-2xl"
                >
                  <span
                    className="block relative aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-900 rounded-2xl shadow-xs border border-zinc-200/80 dark:border-zinc-800 group-hover:border-[#4A3728]/50 dark:group-hover:border-[#D4B896]/50 transition-all"
                    onContextMenu={(e) => e.preventDefault()}
                  >
                    <Image
                      src={proy.mainImg}
                      alt={proy.title}
                      fill
                      priority={index < 4}
                      loading={index < 4 ? "eager" : "lazy"}
                      className="object-cover transition-transform duration-700 group-hover:scale-105 select-none"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      draggable={false}
                    />
                    <span className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10 pointer-events-none">
                      <span className="p-2.5 rounded-full bg-white/90 text-zinc-900 shadow-md">
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </span>

                    {totalPhotos > 1 && (
                      <span className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[11px] font-medium tabular-nums pointer-events-none">
                        <Images className="w-3 h-3" aria-hidden="true" />
                        <span>{totalPhotos}</span>
                      </span>
                    )}
                  </span>
                  <span className="block mt-3 px-1">
                    <span className="block text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white truncate group-hover:text-[#4A3728] dark:group-hover:text-[#D4B896] transition-colors">
                      {proy.title}
                    </span>
                    <span className="block text-[11px] text-[#634E3A] dark:text-[#D4B896] font-semibold uppercase tracking-wider mt-0.5">
                      {proy.category}
                    </span>
                  </span>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {visibleItems < filtered.length && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={loadMore}
              className="flex items-center gap-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#4A3728] dark:hover:bg-[#D4B896] hover:text-white dark:hover:text-zinc-950 transition-all duration-300 group cursor-pointer"
            >
              <span>Cargar más proyectos ({filtered.length - visibleItems})</span>
              <Plus
                className="w-4 h-4 group-hover:rotate-90 transition-transform"
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Galería de ${selectedProject.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-100 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 text-white p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-all z-110 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Cerrar galería del proyecto"
            >
              <Close className="w-5 h-5" aria-hidden="true" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl flex flex-col items-center"
            >
              <div className="relative w-full flex items-center justify-center">
                {allImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImg}
                      aria-label="Imagen anterior del proyecto"
                      className="absolute left-1 md:-left-16 text-white p-3 rounded-full bg-black/40 hover:bg-white/15 transition-colors z-20 cursor-pointer"
                    >
                      <ChevronLeft className="w-6 h-6" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={nextImg}
                      aria-label="Imagen siguiente del proyecto"
                      className="absolute right-1 md:-right-16 text-white p-3 rounded-full bg-black/40 hover:bg-white/15 transition-colors z-20 cursor-pointer"
                    >
                      <ChevronRight className="w-6 h-6" aria-hidden="true" />
                    </button>
                  </>
                )}

                <div
                  className="relative flex items-center justify-center max-h-[68vh]"
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <motion.img
                    key={currentImgIdx}
                    initial={{ opacity: 0.4, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    src={allImages[currentImgIdx]}
                    alt={`${selectedProject.title} - Foto ${currentImgIdx + 1}`}
                    className="max-h-[68vh] object-contain rounded-xl shadow-sm select-none"
                    draggable={false}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none overflow-hidden rounded-xl opacity-45">
                    <div className="relative w-16 h-16 md:w-24 md:h-24 mb-1">
                      <Image
                        src="/assets/images/logoA.webp"
                        alt="Watermark Muebles Maldonado"
                        fill
                        unoptimized
                        className="object-contain drop-shadow-md"
                        draggable={false}
                      />
                    </div>
                    <div className="text-white font-semibold text-xs md:text-sm tracking-wide drop-shadow-md">
                      +593 95 950 4842
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 text-center space-y-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D4B896]">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-white font-semibold text-base md:text-lg mt-0.5">
                    {selectedProject.title}
                  </h3>
                  <p className="text-zinc-400 text-xs uppercase tracking-wider font-medium mt-1 tabular-nums">
                    {currentImgIdx + 1} / {allImages.length}
                  </p>
                </div>

                {allImages.length > 1 && (
                  <div className="flex items-center justify-center gap-2 overflow-x-auto max-w-full py-1">
                    {allImages.map((imgUrl, idx) => (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setCurrentImgIdx(idx)}
                        aria-label={`Ver foto ${idx + 1}`}
                        className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                          currentImgIdx === idx
                            ? "border-[#D4B896] scale-105"
                            : "border-transparent opacity-55 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={imgUrl}
                          alt=""
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                <div>
                  <button
                    type="button"
                    onClick={() => handleQuoteSimilar(selectedProject)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#166534] hover:bg-[#14532d] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-lg cursor-pointer"
                  >
                    <Whatsapp className="w-4 h-4" aria-hidden="true" />
                    <span>Cotizar un diseño similar</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
