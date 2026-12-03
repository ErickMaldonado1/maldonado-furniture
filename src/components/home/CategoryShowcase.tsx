"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowNarrowRight } from "@/utils/icons/actions";

const categories = [
  {
    name: "Camas Lineales",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769995574/maldonado-furniture/products/revj9kwq1m6cu0dt8was.webp",
    href: "/dormitorio/camas-lineales",
    tag: "Minimalista",
  },
  {
    name: "Clósets",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1786233117/dormitorio-page_vyz24g.webp",
    href: "/closets",
    tag: "Funcional",
  },
  {
    name: "Cocina",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769127395/cocina_stp9o1.webp",
    href: "/cocina/",
    tag: "Integral",
  },
  {
    name: "Cómodas",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1787109140/maldonado-furniture/products/gbtexxwrbpluqyq06gan.webp",
    href: "/dormitorio/comodas",
    tag: "Elegante",
  },
  {
    name: "Veladores",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1786982073/maldonado-furniture/products/pmm2otqtsuzbkyozyrv2.webp",
    href: "/dormitorio/veladores",
    tag: "Moderno",
  },
  {
    name: "Muebles de TV",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769918623/maldonado-furniture/products/cridxxmounhabfnoxnyo.webp",
    href: "/sala/muebles-tv",
    tag: "Escultural",
  },

  {
    name: "Aparadores",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1770158971/maldonado-furniture/products/s1zbhksggqc4meitoraj.webp",
    href: "/sala/aparadores",
    tag: "Sofisticado",
  },
  {
    name: "Mesas de Centro",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1770161665/maldonado-furniture/products/piete4kbki8cylmu7psn.webp",
    href: "/sala/mesas-de-centro",
    tag: "Central",
  },
  {
    name: "Escritorios",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769954367/maldonado-furniture/products/qw3bewwgy7ednw8ytdcr.webp",
    href: "/oficina/escritorios",
    tag: "Productivo",
  },
  {
    name: "Libreros",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1770164331/maldonado-furniture/products/clgysfgzb3ilvfrha6vr.webp",
    href: "/oficina/libreros",
    tag: "Estudio",
  },
  {
    name: "Archivadores",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769958515/maldonado-furniture/products/ejh4fky3i6llm7zm7ugn.webp",
    href: "/oficina/archivadores",
    tag: "Organización",
  },
  {
    name: "Complementos",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1770162241/maldonado-furniture/products/jcienn2bef6xkqmx0sls.webp",
    href: "/productos",
    tag: "Exclusivo",
  },
];

const CategoryShowcase = () => {
  return (
    <section className="py-8 md:py-14 bg-white dark:bg-[#050505] transition-colors duration-500">
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-6 md:mb-10 border-b border-zinc-100 dark:border-zinc-800/50 pb-6">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-none">
            Nuestras{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037]">
              colecciones
            </span>
          </h2>

          <Link
            href="/productos"
            className="group flex items-center gap-2 text-sm md:text-base text-zinc-900 dark:text-zinc-100 hover:text-[#4A3728] dark:hover:text-[#D4B896] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#634E3A] rounded"
            aria-label="Ver catálogo completo de colecciones"
          >
            <span className="hidden sm:inline">VER CATÁLOGO COMPLETO</span>
            <span className="sm:hidden">CATÁLOGO</span>
            <ArrowNarrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform text-[#4A3728]" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-3 md:gap-4">
          {categories.map((cat, idx) => {
            const layoutClass =
              idx < 2
                ? "lg:col-span-6 aspect-[4/4] lg:aspect-[16/10]"
                : idx < 6
                  ? "lg:col-span-3 aspect-[4/4]"
                  : "lg:col-span-2 aspect-[4/4] lg:aspect-[4/5]";

            return (
              <Link
                key={idx}
                href={cat.href}
                aria-label={`Ver colección ${cat.name}`}
                className={`group relative overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 transition-all duration-500 shadow-xs hover:shadow-xl flex flex-col justify-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#634E3A] ${layoutClass}`}
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  loading="lazy"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes={
                    idx < 2
                      ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 50vw"
                      : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 22vw"
                  }
                />

                <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-black/85 via-black/45 to-transparent pointer-events-none transition-opacity duration-300" />

                <div className="absolute inset-0 p-3.5 sm:p-4 flex flex-col justify-end z-10">
                  <div className="space-y-1">
                    {cat.tag && (
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-[#D4B896]">
                        {cat.tag}
                      </span>
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-medium text-white leading-snug drop-shadow-sm ${
                          idx < 2 ? "text-base sm:text-xl" : "text-xs sm:text-sm"
                        }`}
                      >
                        {cat.name}
                      </h3>
                      <ArrowNarrowRight
                        className="w-3.5 h-3.5 text-[#D4B896] shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
