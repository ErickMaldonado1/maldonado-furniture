"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { Whatsapp } from "@/utils/icons/social";
import { proyectosPuertas } from "@/utils/proyectos/puertas";
import { proyectosBanos } from "@/utils/proyectos/banos";

interface AdditionalCustomLinesProps {
  title?: string;
  subtitle?: string;
}

export function AdditionalCustomLines({
  title = "También fabricamos puertas y muebles de baño a medida",
  subtitle = "Complementa tu cocina, clóset o remodelación integral en Quito y proyectos en Ecuador",
}: AdditionalCustomLinesProps) {
  const lines = [
    {
      key: "banos",
      badge: "RH Tropical",
      title: "Muebles de baño a medida",
      description:
        "Muebles bajos, cajoneras, vanities y gabinetes altos fabricados en RH tropical resistente a la humedad del vapor y salpicaduras diarias.",
      highlights: [
        "RH tropical 15 mm y 18 mm",
        "Diseño adaptado a lavamanos y tubería",
        "Acabados madera y tonos neutros",
      ],
      images: proyectosBanos.slice(0, 2).map((p) => ({
        src: p.mainImg,
        alt: p.title,
      })),
      projectsHref: "/proyectos?categoria=Baños",
      whatsappText:
        "Hola Muebles Maldonado, me interesa cotizar un mueble de baño a medida en RH tropical.",
    },
    {
      key: "puertas",
      badge: "Madera y Melamina",
      title: "Puertas principales y de paso",
      description:
        "Puertas interiores y principales fabricadas en melamina, MDP estándar o madera sólida de Seike, con tonos que armonizan con tus clósets.",
      highlights: [
        "Puertas de paso y principales",
        "Marcos, tapajuntas y acabados uniformes",
        "Variedad de tonos Pelikano y Edimca",
      ],
      images: proyectosPuertas.slice(0, 2).map((p) => ({
        src: p.mainImg,
        alt: p.title,
      })),
      projectsHref: "/proyectos?categoria=Puertas",
      whatsappText:
        "Hola Muebles Maldonado, quisiera cotizar puertas principales o de paso a medida.",
    },
  ];

  return (
    <section className="py-10 md:py-16 bg-white dark:bg-[#050505] border-t border-zinc-100 dark:border-zinc-900">
      <div className="max-w-360 mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800/60 pb-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#4A3728] dark:text-[#D4B896]">
              Soluciones complementarias
            </span>
            <h2 className="mt-1 text-2xl md:text-3xl font-medium text-zinc-900 dark:text-white leading-tight">
              {title}
            </h2>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md md:text-right">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {lines.map((line) => (
            <article
              key={line.key}
              className="rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-[#FAF9F7] dark:bg-zinc-900/40 overflow-hidden flex flex-col justify-between"
            >
              <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-white dark:bg-zinc-900">
                {line.images.map((img) => (
                  <div
                    key={img.src}
                    className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 1024px) 48vw, 24vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#4A3728]/10 text-[#4A3728] dark:bg-[#D4B896]/15 dark:text-[#D4B896]">
                    {line.badge}
                  </span>
                  <h3 className="text-xl font-medium text-zinc-900 dark:text-white">
                    {line.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {line.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {line.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={`https://wa.me/593959504842?text=${encodeURIComponent(line.whatsappText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#166534] hover:bg-[#14532d] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <Whatsapp className="w-4 h-4" aria-hidden="true" />
                    <span>Cotizar por WhatsApp</span>
                  </a>
                  <Link
                    href={line.projectsHref}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-zinc-300 dark:border-zinc-700 text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 hover:border-[#4A3728] dark:hover:border-[#D4B896] transition-colors"
                  >
                    <span>Ver proyectos</span>
                    <FiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
