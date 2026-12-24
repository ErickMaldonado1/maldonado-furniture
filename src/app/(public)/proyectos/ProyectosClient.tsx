"use client";
import React, { useState, useMemo, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  proyectos,
  categorias,
  getCategoryCounts,
  getUniqueProjectImages,
  resolveCategoryParam,
  shuffleProjects,
  type CategoriaFiltro,
  type Proyecto,
} from "@/utils/proyectos";
import { Plus } from "@/utils/icons/actions";
import { ArrowUp, Images } from "lucide-react";
import Image from "next/image";
import { ProjectLightbox } from "@/components/projects/ProjectLightbox";

const PAGE_INITIAL_COUNT = 12;
const PAGE_STEP_COUNT = 8;

interface ProyectosClientProps {
  initialSeed?: number;
}

export default function ProyectosPage({
  initialSeed = 0,
}: ProyectosClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filter = resolveCategoryParam(searchParams.get("categoria"));

  const [selectedProject, setSelectedProject] = useState<Proyecto | null>(null);
  const [visibleItems, setVisibleItems] = useState(PAGE_INITIAL_COUNT);
  const [prevFilter, setPrevFilter] = useState<CategoriaFiltro>(filter);
  const [showBackToTop, setShowBackToTop] = useState(false);

  if (prevFilter !== filter) {
    setPrevFilter(filter);
    setVisibleItems(PAGE_INITIAL_COUNT);
  }

  const randomizedProjects = useMemo(
    () => shuffleProjects(proyectos, initialSeed),
    [initialSeed],
  );

  const categoryCounts = useMemo(() => getCategoryCounts(proyectos), []);

  const filtered = useMemo(() => {
    return filter === "Todos"
      ? randomizedProjects
      : randomizedProjects.filter((p) => p.category === filter);
  }, [filter, randomizedProjects]);

  const displayedProjects = filtered.slice(0, visibleItems);
  const progressPct =
    filtered.length > 0
      ? Math.min(
          100,
          Math.round((displayedProjects.length / filtered.length) * 100),
        )
      : 0;

  const loadMore = () => setVisibleItems((prev) => prev + PAGE_STEP_COUNT);

  const handleFilterChange = (cat: CategoriaFiltro) => {
    setVisibleItems(PAGE_INITIAL_COUNT);
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "Todos") {
      params.delete("categoria");
    } else {
      params.set("categoria", cat);
    }
    const qs = params.toString();
    router.replace(qs ? `/proyectos?${qs}` : "/proyectos", { scroll: false });
  };

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="mt-14 sm:mt-16 md:mt-[70px] lg:mt-[114px] min-h-screen bg-white dark:bg-[#050505] transition-colors duration-300">
      <section className="pt-8 md:pt-12 pb-4 max-w-360 mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-4">
          <div className="text-center md:text-left space-y-2">
            <span className="label-premium text-[#634E3A] dark:text-[#D4B896] block">
              Experiencia Comprobada · Quito, Ecuador
            </span>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-none">
              Proyectos{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037] dark:from-[#C4A482] dark:to-[#E0CCA7]">
                Entregados
              </span>
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 tabular-nums">
            Mostrando{" "}
            <span className="font-semibold text-zinc-900 dark:text-white">
              {displayedProjects.length}
            </span>{" "}
            de{" "}
            <span className="font-semibold text-zinc-900 dark:text-white">
              {filtered.length}
            </span>{" "}
            {filter === "Todos" ? "proyectos" : `en ${filter}`}
          </p>
        </div>
      </section>

      <div className="sticky top-[56px] sm:top-[64px] md:top-[69px] lg:top-[113px] z-30 bg-white/92 dark:bg-[#050505]/92 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800/60 mb-6 md:mb-10">
        <div className="max-w-360 mx-auto px-4 sm:px-6 py-3">
          <div
            role="group"
            aria-label="Filtrar proyectos por categoría"
            className="flex items-center flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-0.5 sm:pb-0"
          >
            {categorias.map((cat) => {
              const isSelected = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleFilterChange(cat)}
                  aria-pressed={isSelected}
                  className={`shrink-0 px-4 sm:px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-300 rounded-full border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728] ${
                    isSelected
                      ? "bg-[#4A3728] border-[#4A3728] text-white shadow-md dark:bg-[#D4B896] dark:border-[#D4B896] dark:text-zinc-950"
                      : "bg-white/80 dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-[#4A3728] dark:hover:border-[#D4B896]"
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
      </div>

      <section className="pb-16 max-w-360 mx-auto px-4 sm:px-6">
        {filtered.length === 0 ? (
          <div className="py-20 px-6 text-center rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/30">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#FAF7F2] dark:bg-zinc-800 border border-[#E8DFD3] dark:border-zinc-700 flex items-center justify-center mb-4">
              <Images
                className="w-6 h-6 text-[#634E3A] dark:text-[#D4B896]"
                aria-hidden="true"
              />
            </div>
            <h2 className="text-lg sm:text-xl font-medium text-zinc-900 dark:text-white">
              Próximamente proyectos de {filter}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
              Estamos actualizando nuestra galería fotográfica de {filter.toLowerCase()} fabricados a medida. Si necesitas cotizar un diseño, escríbenos por WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://wa.me/593959504842?text=${encodeURIComponent(
                  `Hola Muebles Maldonado, quiero cotizar un proyecto de ${filter} a medida.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#166534] hover:bg-[#14532d] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
              >
                Cotizar {filter} por WhatsApp
              </a>
              <button
                type="button"
                onClick={() => handleFilterChange("Todos")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-[#4A3728] dark:hover:border-[#D4B896] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Ver todos los proyectos
              </button>
            </div>
          </div>
        ) : (
          <>
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {displayedProjects.map((proy, index) => {
                  const totalPhotos = getUniqueProjectImages(proy).length;

                  return (
                    <motion.button
                      key={proy.id}
                      type="button"
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      onClick={() => setSelectedProject(proy)}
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

            <div className="mt-12 sm:mt-14 flex flex-col items-center gap-4">
              <div className="w-full max-w-xs space-y-1.5 text-center">
                <p className="text-xs text-zinc-600 dark:text-zinc-400 tabular-nums">
                  Has visto {displayedProjects.length} de {filtered.length}{" "}
                  proyectos
                </p>
                <div className="h-1 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#4A3728] dark:bg-[#D4B896] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {visibleItems < filtered.length && (
                <button
                  type="button"
                  onClick={loadMore}
                  className="flex items-center gap-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#4A3728] dark:hover:bg-[#D4B896] hover:text-white dark:hover:text-zinc-950 transition-all duration-300 group cursor-pointer"
                >
                  <span>
                    Cargar más proyectos ({filtered.length - visibleItems})
                  </span>
                  <Plus
                    className="w-4 h-4 group-hover:rotate-90 transition-transform"
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
          </>
        )}
      </section>

      <AnimatePresence>
        {showBackToTop && !selectedProject && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Volver arriba"
            className="fixed bottom-24 right-5 sm:right-6 z-40 p-3 rounded-full bg-white/95 dark:bg-zinc-900/95 text-[#4A3728] dark:text-[#D4B896] border border-zinc-200 dark:border-zinc-700 shadow-lg hover:bg-[#4A3728] hover:text-white dark:hover:bg-[#D4B896] dark:hover:text-zinc-950 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728]"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        projectsList={filtered}
        onSelectProject={setSelectedProject}
      />
    </main>
  );
}
