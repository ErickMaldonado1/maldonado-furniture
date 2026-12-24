import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/layout/navBar/NavBar";
import Footer from "@/components/layout/footer/Footer";
import { MainProvider } from "@/providers/MainProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mueblesmaldonadoec.com"),
  title:
    "Muebles Maldonado | Muebles a medida y modernos en Quito, Ecuador",
  description:
    "Fabricantes directos de muebles modernos y a medida en Quito y todo Ecuador. Cocinas, clósets, dormitorios, muebles de baño, puertas, muebles de TV y oficina en melamina Pelikano, Masisa, Edimca y madera con envío e instalación.",
  keywords: [
    "muebles quito",
    "muebles ecuador",
    "muebles a medida quito",
    "muebles a medida ecuador",
    "fabricantes de muebles quito",
    "mueblerías en quito norte",
    "mueblerías en ecuador",
    "tienda de muebles online ecuador",
    "muebles de melamina y madera",
    "muebles de melamina quito",
    "muebles de melamina pelikano",
    "muebles en melamina rh",
    "muebles de madera quito",
    "muebles de madera ecuador",
    "carpintería moderna quito",
    "muebles de cocina quito",
    "closets a medida quito",
    "muebles de dormitorio modernos",
    "muebles de baño a medida quito",
    "puertas de madera y melamina quito",
    "muebles de tv modernos quito",
    "escritorios home office quito",
    "muebles para departamentos pequeños quito",
    "muebles a medida cumbayá y tumbaco",
    "muebles personalizados valle de los chillos",
  ],
  authors: [{ name: "Muebles Maldonado", url: "https://www.mueblesmaldonadoec.com" }],
  creator: "Muebles Maldonado",
  publisher: "Muebles Maldonado",
  category: "Muebles y Diseño de Interiores",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://www.mueblesmaldonadoec.com",
  },
  openGraph: {
    title:
      "Muebles Maldonado | ¡Muebles a medida y modernos con los mejores precios!",
    description:
      "Muebles Maldonado: Fabricación de muebles a medida, modernos y con los mejores precios. Especialistas en dormitorios, muebles de tv, muebles de cocina, oficina y todo para tu hogar.",
    url: "https://www.mueblesmaldonadoec.com",
    siteName: "Muebles Maldonado",
    images: [
      {
        url: "https://res.cloudinary.com/dwvruzkll/image/upload/v1769127395/cocina_stp9o1.webp",
        width: 1200,
        height: 630,
        alt: "Muebles Maldonado",
      },
    ],
    locale: "es_EC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Muebles Maldonado | ¡Muebles a medida y modernos con los mejores precios!",
    description:
      "Muebles Maldonado: Fabricación de muebles a medida, modernos y con los mejores precios en Quito. Dormitorios, muebles de TV, cocinas y oficinas.",
    images: [
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769127395/cocina_stp9o1.webp",
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  "name": "Muebles Maldonado",
  "description": "Fabricación de muebles a medida, modernos y con los mejores precios en Quito Ecuador. Especialistas en dormitorios, cocinas, muebles de TV, closets y oficinas.",
  "image": "https://res.cloudinary.com/dwvruzkll/image/upload/v1769127395/cocina_stp9o1.webp",
  "@id": "https://www.mueblesmaldonadoec.com",
  "url": "https://www.mueblesmaldonadoec.com",
  "telephone": "+593959504842",
  "priceRange": "$$",
  "currenciesAccepted": "USD",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Sector Condado Alto",
    "addressLocality": "Quito",
    "addressRegion": "Pichincha",
    "addressCountry": "EC"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -0.1806532,
    "longitude": -78.4678382
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  ],
  "areaServed": [
    { "@type": "City", "name": "Quito" },
    { "@type": "Place", "name": "Cumbayá" },
    { "@type": "Place", "name": "Tumbaco" },
    { "@type": "Place", "name": "Valle de los Chillos" },
    { "@type": "City", "name": "Sangolquí" },
    { "@type": "AdministrativeArea", "name": "Pichincha" },
    { "@type": "Country", "name": "Ecuador" }
  ],
  "sameAs": [
    "https://www.instagram.com/muebles_maldonad/",
    "https://www.facebook.com/MueblesMaldonad/",
    "https://www.pinterest.com/mueblesmaldonadoec/"
  ],
  "knowsAbout": [
    "Muebles en melamina Pelikano, Masisa y Edimca",
    "Muebles de madera a medida en Quito y Ecuador",
    "Cocinas integrales en melamina RH",
    "Clósets y walking closets personalizados",
    "Muebles de baño, puertas, dormitorios, salas y oficinas"
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${jost.variable} font-sans antialiased bg-white dark:bg-[#0a0a0a] transition-colors duration-500`}
        suppressHydrationWarning={true}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          storageKey="maldonado-theme"
        >
          <MainProvider>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-1 ">{children}</main>
              <Footer />
            </div>
          </MainProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
