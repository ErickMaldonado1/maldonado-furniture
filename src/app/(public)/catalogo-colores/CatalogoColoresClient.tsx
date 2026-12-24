"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Search, X, Maximize2 } from "lucide-react";

const ColorModal = dynamic(() => import("@/components/ui/ColorModal"), {
  ssr: false,
});

type ColorCompany = "PELIKANO" | "EDIMCA" | "MASISA";

type ColorItem = {
  id: string;
  name: string;
  company: ColorCompany;
  slug: string | null;
  hexCode: string | null;
  imageUrl: string | null;
  createdAt?: Date;
  updatedAt?: Date;
};

type SelectedColor = {
  id: string;
  nombre: string;
  url: string | null;
  empresaId: ColorCompany;
  hexCode: string | null;
};

type CatalogoColoresClientProps = {
  initialColors: ColorItem[];
};

const EMPRESAS = [
  {
    id: "PELIKANO" as const,
    nombre: "Pelíkano",
    formato: "2.44 x 2.15 mts",
  },
  {
    id: "EDIMCA" as const,
    nombre: "Agl. Cotopaxi",
    formato: "2.44 x 2.15 mts",
  },
  {
    id: "MASISA" as const,
    nombre: "Masisa",
    formato: "2.50 x 1.83 mts",
  },
];

export default function CatalogoColoresClient({
  initialColors = [],
}: CatalogoColoresClientProps) {
  const [activeEmpresa, setActiveEmpresa] = useState<ColorCompany>("PELIKANO");

  const [searchQuery, setSearchQuery] = useState("");

  const [selectedColor, setSelectedColor] = useState<SelectedColor | null>(
    null,
  );

  useEffect(() => {
    document.body.style.overflow = selectedColor ? "hidden" : "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedColor]);

  const countsByCompany = useMemo(() => {
    return initialColors.reduce<Record<ColorCompany, number>>(
      (acc, c) => {
        acc[c.company] = (acc[c.company] || 0) + 1;
        return acc;
      },
      { PELIKANO: 0, EDIMCA: 0, MASISA: 0 },
    );
  }, [initialColors]);

  const coloresAMostrar = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (query) {
      return initialColors.filter((color) =>
        color.name.toLowerCase().includes(query),
      );
    }

    return initialColors.filter((color) => color.company === activeEmpresa);
  }, [initialColors, activeEmpresa, searchQuery]);

  const getEmpresaNombre = (company: ColorCompany) => {
    const empresa = EMPRESAS.find((item) => item.id === company);

    return empresa?.nombre || company;
  };

  const openColor = (color: ColorItem) => {
    setSelectedColor({
      id: color.id,
      nombre: color.name,
      url: color.imageUrl,
      empresaId: color.company,
      hexCode: color.hexCode,
    });
  };

  const handleNav = (direction: number) => {
    if (!selectedColor || coloresAMostrar.length === 0) {
      return;
    }

    const currentIndex = coloresAMostrar.findIndex(
      (color) => color.id === selectedColor.id,
    );

    if (currentIndex === -1) {
      return;
    }

    const nextIndex =
      (currentIndex + direction + coloresAMostrar.length) %
      coloresAMostrar.length;

    const nextColor = coloresAMostrar[nextIndex];

    if (!nextColor) {
      return;
    }

    setSelectedColor({
      id: nextColor.id,
      nombre: nextColor.name,
      url: nextColor.imageUrl,
      empresaId: nextColor.company,
      hexCode: nextColor.hexCode,
    });
  };

  const selectedEmpresa = EMPRESAS.find(
    (empresa) => empresa.id === selectedColor?.empresaId,
  );

  return (
    <main className="min-h-screen bg-white dark:bg-[#050505] pb-20 transition-colors">
      <section className="pt-24 md:pt-32 px-4 sm:px-6 max-w-360 mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-100 dark:border-zinc-800/60 pb-6 md:pb-8">
          <div className="space-y-2 max-w-2xl">
            <span className="label-premium text-[#634E3A] dark:text-[#D4B896] block">
              Muestrario Oficial · Pelíkano, Agl. Cotopaxi & Masisa
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-tight">
              Catálogo de{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#7A5638] dark:from-[#C4A482] dark:to-[#E0CCA7]">
                Colores y Texturas
              </span>
            </h1>

            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
              Explora acabados en melamina y tableros de alta resistencia para personalizar tu cocina, clóset, dormitorio u oficina. Haz clic en cualquier textura para verla en detalle.
            </p>
          </div>

          <div className="relative w-full md:w-80 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4 pointer-events-none" />

            <input
              type="text"
              aria-label="Buscar color o textura"
              placeholder="Buscar color (ej. Roble, Taupe, Blanco)..."
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 focus:border-[#4A3728] dark:focus:border-[#D4B896] focus:ring-1 focus:ring-[#4A3728] dark:focus:ring-[#D4B896] outline-none text-xs sm:text-sm font-medium text-zinc-900 dark:text-white placeholder:text-zinc-400 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Limpiar búsqueda"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      <nav
        aria-label="Fabricantes de melamina"
        className="sticky top-16 md:top-20 z-30 bg-white/95 dark:bg-[#050505]/95 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800/60"
      >
        <div className="max-w-360 mx-auto flex items-center gap-2 sm:gap-4 py-3 px-4 sm:px-6 overflow-x-auto no-scrollbar">
          {EMPRESAS.map((empresa) => {
            const isActive = activeEmpresa === empresa.id && searchQuery === "";
            const count = countsByCompany[empresa.id];

            return (
              <button
                key={empresa.id}
                type="button"
                onClick={() => {
                  setActiveEmpresa(empresa.id);
                  setSearchQuery("");
                }}
                className={`relative shrink-0 px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? "bg-[#4A3728] dark:bg-[#D4B896] text-white dark:text-zinc-950 border-[#4A3728] dark:border-[#D4B896] shadow-xs"
                    : "bg-zinc-50 dark:bg-zinc-900/60 text-zinc-700 dark:text-zinc-300 border-zinc-200/80 dark:border-zinc-800 hover:border-[#4A3728]/50 dark:hover:border-[#D4B896]/50"
                }`}
              >
                <span className="text-xs sm:text-sm font-semibold tracking-wide">
                  {empresa.nombre}
                </span>
                <span
                  className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full tabular-nums ${
                    isActive
                      ? "bg-white/20 dark:bg-black/15 text-white dark:text-zinc-950"
                      : "bg-zinc-200/70 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

          {!searchQuery.trim() && (
            <span className="hidden lg:inline-flex ml-auto text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
              Formato de tablero:{" "}
              <strong className="ml-1 text-zinc-800 dark:text-zinc-200">
                {EMPRESAS.find((e) => e.id === activeEmpresa)?.formato}
              </strong>
            </span>
          )}
        </div>
      </nav>

      <section className="px-4 sm:px-6 py-8 max-w-360 mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {searchQuery.trim()
                ? "Resultados de búsqueda"
                : `${getEmpresaNombre(activeEmpresa)} · Tablero ${
                    EMPRESAS.find((e) => e.id === activeEmpresa)?.formato || ""
                  }`}
            </p>

            {searchQuery.trim() && (
              <p className="text-xs text-zinc-500 mt-1">
                Buscando:{" "}
                <span className="font-bold text-zinc-800 dark:text-zinc-200">
                  &ldquo;{searchQuery}&rdquo;
                </span>
              </p>
            )}
          </div>

          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 tabular-nums">
            {coloresAMostrar.length}{" "}
            {coloresAMostrar.length === 1 ? "acabado" : "acabados"}
          </span>
        </div>

        {coloresAMostrar.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-5">
            {coloresAMostrar.map((color) => (
              <motion.button
                key={color.id}
                type="button"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                onClick={() => openColor(color)}
                aria-label={`Ver detalle de ${color.name.replace(/-/g, " ")} (${getEmpresaNombre(color.company)})`}
                className="group text-left cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 hover:border-[#4A3728]/50 dark:hover:border-[#D4B896]/50 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728]"
              >
                <div
                  className="relative w-full aspect-square overflow-hidden"
                  style={{
                    backgroundColor: color.hexCode || "#cccccc",
                  }}
                >
                  {color.imageUrl ? (
                    <Image
                      src={color.imageUrl}
                      alt={color.name}
                      fill
                      sizes="(max-width: 640px) 46vw, (max-width: 768px) 31vw, (max-width: 1024px) 23vw, 270px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                      style={{
                        backgroundColor: color.hexCode || "#cccccc",
                      }}
                    />
                  )}

                  <span
                    className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/45 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="p-3 sm:p-3.5 flex items-center justify-between gap-2 w-full">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs sm:text-sm font-medium capitalize text-zinc-900 dark:text-white truncate group-hover:text-[#4A3728] dark:group-hover:text-[#D4B896] transition-colors">
                      {color.name.replace(/-/g, " ")}
                    </h3>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                      {getEmpresaNombre(color.company)}
                    </p>
                  </div>

                  {color.hexCode && (
                    <span
                      className="w-4 h-4 rounded-full border border-black/15 dark:border-white/20 shrink-0 shadow-2xs"
                      style={{ backgroundColor: color.hexCode }}
                      aria-hidden="true"
                    />
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center mb-5">
              <Search className="w-6 h-6 text-zinc-400" />
            </div>

            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
              No encontramos colores
            </h3>

            <p className="text-sm text-zinc-500 mt-2 max-w-md mx-auto">
              {searchQuery.trim()
                ? `No existen colores que coincidan con "${searchQuery}".`
                : "Esta empresa todavía no tiene colores registrados."}
            </p>

            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[#4A3728] text-white text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition"
              >
                Limpiar búsqueda
              </button>
            )}
          </div>
        )}
      </section>

      <AnimatePresence>
        {selectedColor && (
          <ColorModal
            selectedColor={selectedColor}
            onClose={() => setSelectedColor(null)}
            onNext={() => handleNav(1)}
            onPrev={() => handleNav(-1)}
            formato={selectedEmpresa?.formato}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
