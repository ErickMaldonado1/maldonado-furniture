"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { proyectos, Proyecto } from "@/utils/proyectos";
import { Plus } from "@/utils/icons/actions";
import { ProjectLightbox } from "@/components/projects/ProjectLightbox";

interface RealProjectsGalleryProps {
  category?: string | null;
  subcategory?: string | null;
  productName?: string;
}

export function RealProjectsGallery({
  category,
  subcategory,
  productName = "este mueble",
}: RealProjectsGalleryProps) {
  const [selectedProject, setSelectedProject] = useState<Proyecto | null>(null);

  const matchedProjects = useMemo(() => {
    const normCat = (category || "").toLowerCase();
    const normSub = (subcategory || "").toLowerCase();

    return proyectos
      .filter((p) => {
        const pCat = p.category.toLowerCase();

        if (normCat.includes("closet") || normSub.includes("closet")) {
          return pCat === "clósets" || pCat === "closets";
        }
        if (
          normCat.includes("baño") ||
          normCat.includes("bano") ||
          normSub.includes("baño") ||
          normSub.includes("bano")
        ) {
          return pCat === "baños" || pCat === "banos";
        }
        if (normCat.includes("puerta") || normSub.includes("puerta")) {
          return pCat === "puertas";
        }
        if (normCat.includes("dormitorio") || normSub.includes("cama")) {
          return pCat === "dormitorio";
        }
        if (
          normCat.includes("sala") ||
          normSub.includes("tv") ||
          normSub.includes("aparador")
        ) {
          return pCat === "sala";
        }
        if (
          normCat.includes("oficina") ||
          normSub.includes("escritorio") ||
          normSub.includes("librero")
        ) {
          return pCat === "oficina";
        }
        if (normCat.includes("cocina") || normSub.includes("modular")) {
          return pCat === "cocina";
        }
        if (normCat.includes("medida")) {
          return pCat === "muebles a medida";
        }

        return pCat === normCat;
      })
      .slice(0, 4);
  }, [category, subcategory]);

  if (matchedProjects.length === 0) return null;

  const handleConsultProject = (proj: Proyecto) => {
    const origin = typeof window !== "undefined" ? window.location.href : "";
    const message = `👋 ¡Hola Muebles Maldonado! Estaba viendo "${productName}" y me encantó el proyecto real terminado: "${proj.title}". ¿Podrían darme más información sobre costo de fabricación e instalación similar para mi hogar? Enlace: ${origin}`;
    window.open(
      `https://wa.me/593959504842?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  return (
    <section className="pt-6 border-t border-zinc-200/80 dark:border-zinc-800 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="label-premium text-[#634E3A] dark:text-[#D4B896] block">
            Trabajos reales en Quito y alrededores
          </span>
          <h3 className="text-lg sm:text-xl font-medium text-zinc-900 dark:text-white">
            Fabricados por Muebles Maldonado en Hogares Reales
          </h3>
        </div>
        <p className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
          Fotografías reales de entregas e instalaciones
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {matchedProjects.map((proj) => (
          <div
            key={proj.id}
            role="button"
            tabIndex={0}
            aria-label={`Ver proyecto ${proj.title}`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedProject(proj);
              }
            }}
            onClick={() => setSelectedProject(proj)}
            className="group cursor-pointer rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col transition-all duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#634E3A]"
          >
            <div className="relative aspect-square w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
              <Image
                src={proj.mainImg}
                alt={proj.title}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="p-2 rounded-full bg-white/90 text-[#4A3728] shadow">
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </div>
            <div className="p-2.5 flex flex-col flex-1">
              <h4 className="text-sm font-medium text-zinc-900 dark:text-white line-clamp-1 group-hover:text-[#634E3A] transition-colors">
                {proj.title}
              </h4>
              <span className="label-premium text-zinc-600 dark:text-zinc-400 mt-0.5">
                {proj.category} • Instalado
              </span>
            </div>
          </div>
        ))}
      </div>

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        projectsList={matchedProjects}
        onSelectProject={setSelectedProject}
        onQuote={handleConsultProject}
        quoteLabel="Cotizar este diseño"
      />
    </section>
  );
}
