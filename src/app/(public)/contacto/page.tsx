import { Metadata } from "next";
import ContactoClient from "./ContactoClient";

export const metadata: Metadata = {
  title: "Contacto y Asesoría de Diseño de Interiores | Muebles Maldonado",
  description:
    "Cotiza tus muebles personalizados de melamina y madera en Quito y Ecuador. Visita nuestra fábrica o contáctanos por WhatsApp para diseñar tus clósets, camas o cocinas.",
  keywords: [
    "contacto muebles maldonado quito",
    "cotizar muebles a medida quito",
    "fábrica de muebles de melamina y madera ecuador",
    "mueblería sector el condado quito",
  ],
  alternates: {
    canonical: "https://www.mueblesmaldonadoec.com/contacto",
  },
  openGraph: {
    title: "Contacto y Asesoría | Muebles Maldonado Quito, Ecuador",
    description:
      "Cotiza muebles de melamina y madera a medida en Quito y todo Ecuador con atención directa de fábrica.",
    url: "https://www.mueblesmaldonadoec.com/contacto",
    siteName: "Muebles Maldonado",
    locale: "es_EC",
    type: "website",
  },
};

export default function Page() {
  return <ContactoClient />;
}
