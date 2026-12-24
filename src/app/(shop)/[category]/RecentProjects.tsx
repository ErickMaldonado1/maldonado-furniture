"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { proyectos, categorias, Proyecto } from "@/utils/proyectos";
import { Plus } from "@/utils/icons/actions";
import { ProjectLightbox } from "@/components/projects/ProjectLightbox";

export default function RecentProjects({
  categorySlug,
}: {
  categorySlug: string;
}) {
  const [selectedProject, setSelectedProject] = useState<Proyecto | null>(null);

  const normalizedSlug = categorySlug.toLowerCase();
  const projectsLinkHref = useMemo(() => {
    if (normalizedSlug === "closets") return "/proyectos?categoria=Clósets";
    if (normalizedSlug === "banos" || normalizedSlug === "baños")
      return "/proyectos?categoria=Baños";
    if (normalizedSlug === "puertas") return "/proyectos?categoria=Puertas";
    const matched = categorias.find(
      (cat) => cat !== "Todos" && normalizedSlug.includes(cat.toLowerCase()),
    );
    return matched ? `/proyectos?categoria=${matched}` : "/proyectos";
  }, [normalizedSlug]);

  const categoryProjects = proyectos
    .filter((p) => {
      const pCategory = p.category.toLowerCase();
      const pTitle = p.title.toLowerCase();

      if (normalizedSlug === "closets") {
        return (
          pCategory === "clósets" ||
          pCategory.includes("closet") ||
          (pCategory.includes("dormitorio") &&
            (pTitle.includes("closet") ||
              pTitle.includes("roper") ||
              pTitle.includes("walking")))
        );
      }

      if (normalizedSlug === "cocina") {
        return pCategory.includes("cocina") || pTitle.includes("cocina");
      }

      if (normalizedSlug === "puertas") {
        return pCategory === "puertas";
      }

      return (
        pCategory.includes(normalizedSlug) || normalizedSlug.includes(pCategory)
      );
    })
    .slice(0, 6);

  if (categoryProjects.length === 0) return null;

  const titlesMap: Record<string, { subtitle: string; title: string }> = {
    cocina: {
      subtitle: "Diseño y fabricación exclusiva",
      title: "Cocinas a Medida",
    },
    closets: {
      subtitle: "Optimización y funcionalidad",
      title: "Clósets y Walking Clósets",
    },
  };

  const currentHeader = titlesMap[normalizedSlug] || {
    subtitle: "Galería de proyectos",
    title: `Proyectos de ${categorySlug}`,
  };

  return (
    <section className="py-10 md:py-20 bg-[#FDFCFB] dark:bg-black border-t border-zinc-100 dark:border-zinc-900 transition-colors">
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 md:mb-12">
          <div className="space-y-2">
            <span className="text-[#4A3728] dark:text-[#D4B896] text-md sm:text-md font-semibold uppercase block">
              {currentHeader.subtitle}
            </span>
            <h2 className="text-xl sm:text-xl md:text-3xl font-medium text-zinc-900 dark:text-white uppercase">
              {currentHeader.title}
            </h2>
          </div>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 max-w-sm mt-4 md:mt-0 text-justify md:text-right">
            Cada espacio es fabricado e instalado a medida, cuidando cada
            detalle estructural y estético para tu hogar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryProjects.map((project) => (
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              aria-label={`Ver proyecto ${project.title}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728] rounded-md"
            >
              <div
                className="relative aspect-4/3 overflow-hidden rounded-md bg-zinc-100 dark:bg-zinc-900"
                onContextMenu={(e) => e.preventDefault()}
              >
                <Image
                  src={project.mainImg}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03] select-none"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  draggable={false}
                />

                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#4A3728] opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
                  <Plus className="h-4 w-4" />
                </div>
              </div>

              <h3 className="mt-3 text-base font-medium text-zinc-900 dark:text-white transition-colors group-hover:text-[#4A3728]">
                {project.title}
              </h3>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href={projectsLinkHref}
            className="group inline-flex items-center gap-3 rounded-md border border-zinc-400 dark:border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-800 dark:text-zinc-200 transition-all duration-300 hover:border-[#4A3728] hover:bg-[#4A3728] hover:text-white"
          >
            Ver todos los proyectos
            <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
          </Link>
        </div>
      </div>

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        projectsList={categoryProjects}
        onSelectProject={setSelectedProject}
      />
    </section>
  );
}
