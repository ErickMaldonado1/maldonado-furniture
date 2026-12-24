import { Suspense } from "react";
import { Metadata } from "next";
import { connection } from "next/server";
import ProyectosClient from "./ProyectosClient";

export const metadata: Metadata = {
  title: "Proyectos de Muebles Personalizados Realizados | Muebles Maldonado",
  description:
    "Galería de cocinas, clósets, baños, puertas, muebles de TV y dormitorios en melamina y madera diseñados e instalados por Muebles Maldonado en Quito y Ecuador.",
  keywords: [
    "proyectos de muebles quito",
    "trabajos realizados en melamina y madera ecuador",
    "cocinas y closets instalados quito",
    "puertas y muebles de baño a medida",
  ],
  alternates: {
    canonical: "https://www.mueblesmaldonadoec.com/proyectos",
  },
  openGraph: {
    title: "Proyectos Realizados en Melamina y Madera | Muebles Maldonado",
    description:
      "Galería real de cocinas, clósets, baños, puertas, salas y oficinas instaladas en Quito y Ecuador.",
    url: "https://www.mueblesmaldonadoec.com/proyectos",
    siteName: "Muebles Maldonado",
    locale: "es_EC",
    type: "website",
  },
};

function ProyectosFallback() {
  return (
    <main className="mt-14 sm:mt-16 md:mt-[70px] lg:mt-[114px] min-h-screen bg-white dark:bg-[#050505]">
      <section className="pt-8 md:pt-12 pb-16 max-w-360 mx-auto px-4 sm:px-6">
        <div className="h-24 mb-8 border-b border-zinc-100 dark:border-zinc-800/50 animate-pulse bg-zinc-50 dark:bg-zinc-900/40 rounded-2xl" />
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="aspect-square rounded-2xl bg-zinc-100 dark:bg-zinc-900 animate-pulse"
            />
          ))}
        </div>
      </section>
    </main>
  );
}

async function DynamicProyectosView() {
  await connection();
  // Se evalúa por request después de connection(), garantizando la misma semilla en SSR e hidratación
  // eslint-disable-next-line react-hooks/purity
  const initialSeed = Math.floor(Math.random() * 0xffffffff);
  return <ProyectosClient initialSeed={initialSeed} />;
}

export default function Page() {
  return (
    <Suspense fallback={<ProyectosFallback />}>
      <DynamicProyectosView />
    </Suspense>
  );
}
