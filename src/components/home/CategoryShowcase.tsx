"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowNarrowRight } from "@/utils/icons/actions";
import { WARM_BLUR_DATA_URL } from "@/utils/image-blur";

interface BentoCollection {
  code: string;
  name: string;
  image: string;
  href: string;
  tag: string;
  room: string;
  gridClass: string;
  isHero?: boolean;
}

const featuredCollections: BentoCollection[] = [
  {
    code: "01",
    name: "Clósets & Vestidores",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1786233117/dormitorio-page_vyz24g.webp",
    href: "/closets",
    tag: "A Medida",
    room: "Dormitorio",
    gridClass:
      "col-span-2 md:col-span-5 md:row-span-2 aspect-[16/10] md:aspect-auto md:h-full",
    isHero: true,
  },
  {
    code: "02",
    name: "Cocinas Integrales",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769127395/cocina_stp9o1.webp",
    href: "/cocina",
    tag: "Melamina RH",
    room: "Cocina",
    gridClass: "col-span-1 md:col-span-4 aspect-square md:aspect-auto md:h-full",
  },
  {
    code: "03",
    name: "Muebles de TV",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769918623/maldonado-furniture/products/cridxxmounhabfnoxnyo.webp",
    href: "/sala/muebles-tv",
    tag: "Escultural",
    room: "Sala",
    gridClass: "col-span-1 md:col-span-3 aspect-square md:aspect-auto md:h-full",
  },
  {
    code: "04",
    name: "Camas Lineales",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769995574/maldonado-furniture/products/revj9kwq1m6cu0dt8was.webp",
    href: "/dormitorio/camas-lineales",
    tag: "Minimalista",
    room: "Dormitorio",
    gridClass: "col-span-1 md:col-span-3 aspect-square md:aspect-auto md:h-full",
  },
  {
    code: "05",
    name: "Escritorios",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769954367/maldonado-furniture/products/qw3bewwgy7ednw8ytdcr.webp",
    href: "/oficina/escritorios",
    tag: "Home Office",
    room: "Oficina",
    gridClass: "col-span-1 md:col-span-4 aspect-square md:aspect-auto md:h-full",
  },
];

const secondaryLines = [
  {
    name: "Cómodas",
    room: "Dormitorio",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1787109140/maldonado-furniture/products/gbtexxwrbpluqyq06gan.webp",
    href: "/dormitorio/comodas",
  },
  {
    name: "Veladores",
    room: "Dormitorio",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1786982073/maldonado-furniture/products/pmm2otqtsuzbkyozyrv2.webp",
    href: "/dormitorio/veladores",
  },
  {
    name: "Aparadores",
    room: "Sala",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1770158971/maldonado-furniture/products/s1zbhksggqc4meitoraj.webp",
    href: "/sala/aparadores",
  },
  {
    name: "Mesas de Centro",
    room: "Sala",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1770161665/maldonado-furniture/products/piete4kbki8cylmu7psn.webp",
    href: "/sala/mesas-de-centro",
  },
  {
    name: "Libreros",
    room: "Oficina",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1770164331/maldonado-furniture/products/clgysfgzb3ilvfrha6vr.webp",
    href: "/oficina/libreros",
  },
  {
    name: "Archivadores",
    room: "Oficina",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769958515/maldonado-furniture/products/ejh4fky3i6llm7zm7ugn.webp",
    href: "/oficina/archivadores",
  },
  {
    name: "Muebles de Baño",
    room: "RH Tropical",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899696/mueble-ba%C3%B1o-1_tscub3.webp",
    href: "/proyectos?categoria=Baños",
  },
  {
    name: "Puertas a Medida",
    room: "Madera y Melamina",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1798150863/umz8nlr2hoxbpdg439zz_hwlbi8.webp",
    href: "/proyectos?categoria=Puertas",
  },
];

const CategoryShowcase = () => {
  return (
    <section
      id="colecciones"
      className="py-10 md:py-16 bg-white dark:bg-[#050505] transition-colors duration-500 scroll-mt-24"
    >
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-6 md:mb-10 border-b border-zinc-100 dark:border-zinc-800/60 pb-6 gap-4">
          <div>
            <span className="label-premium text-[#634E3A] dark:text-[#D4B896] block mb-1.5">
              Arquitectura en Melamina · Líneas Principales
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-none">
              Nuestras{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037] dark:from-[#C4A482] dark:to-[#E0CCA7]">
                colecciones
              </span>
            </h2>
          </div>

          <Link
            href="/productos"
            className="group flex items-center gap-2 text-xs sm:text-sm md:text-base font-medium text-zinc-900 dark:text-zinc-100 hover:text-[#4A3728] dark:hover:text-[#D4B896] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#634E3A] rounded shrink-0"
            aria-label="Ver catálogo completo de colecciones"
          >
            <span className="hidden sm:inline">VER CATÁLOGO COMPLETO</span>
            <span className="sm:hidden">CATÁLOGO</span>
            <ArrowNarrowRight
              className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform text-[#4A3728] dark:text-[#D4B896]"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-12 md:auto-rows-[185px] lg:auto-rows-[220px] xl:auto-rows-[240px] gap-3 md:gap-4">
          {featuredCollections.map((cat) => (
            <Link
              key={cat.code}
              href={cat.href}
              aria-label={`Ver colección ${cat.name}`}
              className={`group relative overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 ring-1 ring-inset ring-black/8 dark:ring-white/10 transition-all duration-500 shadow-xs hover:shadow-xl flex flex-col justify-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#634E3A] ${cat.gridClass}`}
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                loading="lazy"
                placeholder="blur"
                blurDataURL={WARM_BLUR_DATA_URL}
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes={
                  cat.isHero
                    ? "(max-width: 767px) 94vw, (max-width: 1279px) 42vw, 580px"
                    : cat.gridClass.includes("col-span-4")
                      ? "(max-width: 767px) 46vw, (max-width: 1279px) 33vw, 450px"
                      : "(max-width: 767px) 46vw, (max-width: 1279px) 25vw, 340px"
                }
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-black/10 pointer-events-none transition-opacity duration-300" />
              <div className="absolute inset-2.5 rounded-xl border border-white/10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10 p-3.5 sm:p-5 flex flex-col justify-between h-full">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[10px] font-semibold text-[#D4B896] uppercase tracking-wider">
                    {cat.tag}
                  </span>

                  {cat.isHero && (
                    <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 text-zinc-950 text-[11px] font-semibold uppercase tracking-wider opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      Explorar
                      <ArrowNarrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  )}
                </div>

                <div className="space-y-0.5">
                  <span className="inline-block text-[10px] font-medium uppercase tracking-widest text-white/80">
                    {cat.room}
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-medium text-white leading-snug drop-shadow-sm ${
                        cat.isHero
                          ? "text-lg sm:text-2xl"
                          : "text-sm sm:text-lg"
                      }`}
                    >
                      {cat.name}
                    </h3>
                    <ArrowNarrowRight
                      className="w-4 h-4 text-[#D4B896] shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-4 md:mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 md:gap-3">
          {secondaryLines.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-2.5 p-2 rounded-2xl bg-[#FAF9F7] dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 hover:border-[#4A3728]/50 dark:hover:border-[#D4B896]/50 hover:bg-white dark:hover:bg-zinc-900 transition-all duration-200 shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3728]"
            >
              <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 shrink-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  loading="lazy"
                  sizes="48px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#634E3A] dark:text-[#D4B896] block truncate">
                  {item.room}
                </span>
                <h3 className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-white truncate group-hover:text-[#4A3728] dark:group-hover:text-[#D4B896] transition-colors">
                  {item.name}
                </h3>
              </div>
              <ArrowNarrowRight
                className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#4A3728] dark:group-hover:text-[#D4B896] group-hover:translate-x-0.5 transition-all shrink-0 mr-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
