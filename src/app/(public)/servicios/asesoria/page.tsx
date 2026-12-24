import { Metadata } from "next";
import AsesoriaClient from "./AsesoriaClient";

export const metadata: Metadata = {
  title: "Asesoría en Diseño y Planificación de Muebles | Muebles Maldonado",
  description:
    "Planificamos y diseñamos en 3D tus clósets, muebles de cocina, baño y oficina en melamina y madera para optimizar tus espacios en Quito y Ecuador.",
  keywords: [
    "asesoría diseño de muebles quito",
    "diseño 3d cocinas y closets ecuador",
    "muebles de melamina y madera a medida",
    "planificación de espacios quito",
  ],
  alternates: {
    canonical: "https://www.mueblesmaldonadoec.com/servicios/asesoria",
  },
  openGraph: {
    title: "Asesoría en Diseño de Muebles | Muebles Maldonado Quito",
    description:
      "Planificación y diseño 3D de muebles en melamina y madera a medida en Quito y Ecuador.",
    url: "https://www.mueblesmaldonadoec.com/servicios/asesoria",
    siteName: "Muebles Maldonado",
    locale: "es_EC",
    type: "website",
  },
};

export default function Page() {
  return <AsesoriaClient />;
}
