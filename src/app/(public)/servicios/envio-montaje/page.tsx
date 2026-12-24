import { Metadata } from "next";
import EnvioMontajeClient from "./EnvioMontajeClient";

export const metadata: Metadata = {
  title: "Políticas de Envío e Instalación de Muebles | Muebles Maldonado",
  description:
    "Detalles sobre el transporte, armado e instalación de muebles personalizados en melamina y madera en Quito, valles cercanos y envíos a todo Ecuador.",
  keywords: [
    "envío e instalación de muebles quito",
    "armado de muebles de melamina y madera",
    "entrega de muebles a domicilio ecuador",
    "transporte muebles valles quito",
  ],
  alternates: {
    canonical: "https://www.mueblesmaldonadoec.com/servicios/envio-montaje",
  },
  openGraph: {
    title: "Envío e Instalación de Muebles | Muebles Maldonado Ecuador",
    description:
      "Transporte, armado e instalación de muebles de melamina y madera en Quito, Valles y todo Ecuador.",
    url: "https://www.mueblesmaldonadoec.com/servicios/envio-montaje",
    siteName: "Muebles Maldonado",
    locale: "es_EC",
    type: "website",
  },
};

export default function Page() {
  return <EnvioMontajeClient />;
}
