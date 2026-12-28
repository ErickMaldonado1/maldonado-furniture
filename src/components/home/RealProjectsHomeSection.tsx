"use client";

import { useState, useMemo, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { Plus } from "@/utils/icons/actions";
import {
  proyectos,
  shuffleProjects,
  type Proyecto,
} from "@/utils/proyectos";
import { ProjectLightbox } from "@/components/projects/ProjectLightbox";

const FEATURED_PROJECT_CATEGORIES = [
  "Cocina",
  "Clósets",
  "Baños",
  "Puertas",
  "Dormitorio",
  "Sala",
];

const emptySubscribe = () => () => {};
let clientLoadSeed: number | undefined;
function getClientSeed(): number {
  if (clientLoadSeed === undefined) {
    clientLoadSeed = Math.floor(Math.random() * 1_000_000);
  }
  return clientLoadSeed;
}

function pickProjects(seed?: number): Proyecto[] {
  const picked: Proyecto[] = [];
  FEATURED_PROJECT_CATEGORIES.forEach((cat, idx) => {
    const pool = proyectos.filter(
      (p) => p.category.toLowerCase() === cat.toLowerCase(),
    );
    if (pool.length === 0) return;
    if (seed === undefined) {
      picked.push(pool[0]);
    } else {
      const shuffledPool = shuffleProjects(pool, seed + idx * 31);
      picked.push(shuffledPool[0]);
    }
  });
  return seed === undefined ? picked.slice(0, 6) : shuffleProjects(picked, seed).slice(0, 6);
}

export default function RealProjectsHomeSection() {
  const [selectedProject, setSelectedProject] = useState<Proyecto | null>(null);
  const seed = useSyncExternalStore(
    emptySubscribe,
    getClientSeed,
    () => undefined,
  );
  const showcaseProjects = useMemo(() => pickProjects(seed), [seed]);

  if (showcaseProjects.length === 0) return null;

  return (
    <section className="py-10 md:py-16 bg-white dark:bg-[#050505] border-b border-zinc-100 dark:border-zinc-900 transition-colors">
      <div className="max-w-360 mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800/60 pb-6">
          <div>
            <span className="label-premium text-[#634E3A] dark:text-[#D4B896] block mb-1">
              Entregas reales en Quito y Ecuador
            </span>
            <h2 className="text-[clamp(1.375rem,2.4vw,2.125rem)] font-medium text-zinc-900 dark:text-white leading-tight">
              Proyectos{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037] dark:from-[#C4A482] dark:to-[#E0CCA7]">
                instalados
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/catalogo-colores"
              className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-[#4A3728] dark:hover:text-[#D4B896] transition-colors"
            >
              Catálogo de colores →
            </Link>
            <Link
              href="/proyectos"
              className="group inline-flex items-center gap-2 text-xs sm:text-sm md:text-base font-medium text-zinc-900 dark:text-zinc-100 hover:text-[#4A3728] dark:hover:text-[#D4B896] transition-colors"
            >
              <span>VER TODOS LOS PROYECTOS</span>
              <FiArrowRight
                className="w-4 h-4 text-[#4A3728] dark:text-[#D4B896] group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {showcaseProjects.map((project) => (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                aria-label={`Ver proyecto ${project.title}`}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="group cursor-pointer rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-zinc-800 bg-[#FAF9F7] dark:bg-zinc-900/40 flex flex-col transition-all hover:border-[#4A3728]/40 dark:hover:border-[#D4B896]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                  <Image
                    src={project.mainImg}
                    alt={project.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 24vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 text-[#4A3728] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
                <div className="p-3 space-y-0.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#634E3A] dark:text-[#D4B896]">
                    {project.category}
                  </span>
                  <h3 className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-white line-clamp-1">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-[#FAF9F7] dark:bg-zinc-900/50 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#4A3728] dark:text-[#D4B896]">
                  Calidad de fabricación
                </span>
                <h3 className="mt-1 text-xl font-medium text-zinc-900 dark:text-white leading-snug">
                  Trabajamos en MDP estándar y RH tropical
                </h3>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3728] dark:text-[#D4B896]">
                    RH Tropical (Humedad)
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Ideal para cocinas, muebles de baño y clósets contiguos a zonas húmedas.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                    MDP Estándar
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Excelente estabilidad y costo-beneficio para dormitorios, salas, libreros y oficinas.
                  </p>
                </div>
              </div>

              <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                <li className="flex items-center gap-2">
                  <FiCheck className="w-3.5 h-3.5 text-[#4A3728] dark:text-[#D4B896] shrink-0" />
                  <span>Tableros Pelikano, Masisa y Edimca</span>
                </li>
                <li className="flex items-center gap-2">
                  <FiCheck className="w-3.5 h-3.5 text-[#4A3728] dark:text-[#D4B896] shrink-0" />
                  <span>Puertas, cocinas, clósets y baños a medida</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2 border-t border-zinc-200/70 dark:border-zinc-800">
              <Link
                href="/cocina"
                className="flex-1 text-center px-4 py-2.5 rounded-full bg-[#4A3728] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#3a2b20] transition-colors"
              >
                Cocinas
              </Link>
              <Link
                href="/closets"
                className="flex-1 text-center px-4 py-2.5 rounded-full border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-semibold uppercase tracking-wider hover:border-[#4A3728] transition-colors"
              >
                Clósets
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        projectsList={showcaseProjects}
        onSelectProject={setSelectedProject}
      />
    </section>
  );
}
