import { Metadata } from "next";
import ContactoClient from "./ContactoClient";

export const metadata: Metadata = {
  title: "Contacto | Muebles Maldonado — Quito, Ecuador",
  description:
    "Información de contacto de Muebles Maldonado en Quito, Ecuador: WhatsApp, teléfono, correo electrónico, horario de atención, ubicación de nuestra fábrica en Sector Condado Alto y zonas de cobertura.",
  keywords: [
    "contacto muebles maldonado",
    "dirección muebles maldonado quito",
    "teléfono muebles maldonado ecuador",
    "fábrica de muebles sector condado alto quito",
    "horario atención muebles maldonado",
  ],
  alternates: {
    canonical: "https://www.mueblesmaldonadoec.com/contacto",
  },
  openGraph: {
    title: "Contacto | Muebles Maldonado — Quito, Ecuador",
    description:
      "Canales oficiales de atención, ubicación de la fábrica en Quito y horarios de Muebles Maldonado.",
    url: "https://www.mueblesmaldonadoec.com/contacto",
    siteName: "Muebles Maldonado",
    locale: "es_EC",
    type: "website",
  },
};

export default function Page() {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: "Muebles Maldonado",
    url: "https://www.mueblesmaldonadoec.com",
    telephone: "+593959504842",
    email: "mueblesmaldonadoec@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sector Condado Alto",
      addressLocality: "Quito",
      addressRegion: "Pichincha",
      addressCountry: "EC",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "18:00",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Quito" },
      { "@type": "Country", name: "Ecuador" },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd),
        }}
      />
      <ContactoClient />
    </>
  );
}
