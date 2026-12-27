export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface CategorySeoEntry {
  title: string;
  description: string;
  keywords: string[];
  introHtmlText: string;
  highlights: string[];
  faqs: SeoFaqItem[];
}

export interface SubcategorySeoEntry {
  title: string;
  description: string;
  keywords: string[];
  introText: string;
  coverageNote: string;
  faqs: SeoFaqItem[];
}

const BASE_ECUADOR_KEYWORDS = [
  "muebles maldonado",
  "muebles a medida ecuador",
  "muebles quito",
  "fábrica de muebles quito",
  "muebles de melamina ecuador",
  "muebles cumbayá y tumbaco",
  "muebles valle de los chillos",
];

export const CATEGORY_SEO: Record<string, CategorySeoEntry> = {
  cocina: {
    title:
      "Cocinas Integrales a Medida en Quito y Ecuador | MDP Estándar y RH Tropical | Muebles Maldonado",
    description:
      "Diseño y fabricación de cocinas integrales modernas a medida en Quito, Valles y todo Ecuador. Trabajamos en MDP estándar y RH tropical resistente a la humedad (Pelikano, Masisa y Edimca) con herrajes de cierre lento e instalación profesional.",
    keywords: [
      "cocinas integrales quito",
      "muebles de cocina a medida ecuador",
      "cocinas modernas quito",
      "cocinas en rh tropical ecuador",
      "cocinas en mdp estandar",
      "melamina rh cocina quito",
      "fabricantes de cocinas en quito",
      "diseño de cocinas integrales ecuador",
      "muebles de cocina cumbayá",
      "remodelación de cocinas quito",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introHtmlText:
      "Diseñamos, fabricamos e instalamos cocinas integrales modernas a medida en Quito, Cumbayá, Tumbaco, Valle de los Chillos y proyectos en Ecuador. Trabajamos con MDP estándar y RH tropical resistente a la humedad en tableros Pelikano, Masisa , Edimca y tableros importados.",
    highlights: [
      "Fabricación directa en Quito con envíos y coordinación para todo Ecuador",
      "Elección técnica entre MDP estándar y RH tropical según cada zona de humedad",
      "Herrajes de cierre lento, alacenas altas, islas y muebles para electrodomésticos",
    ],
    faqs: [
      {
        question: "¿Qué material recomiendan para una cocina: MDP estándar o RH tropical?",
        answer:
          "Para zonas expuestas al agua y vapor (bajo fregadero, módulos cercanos al lavaplatos o cocinas con alta humedad) recomendamos RH tropical por su resistencia superior. El MDP estándar es una excelente opción para alacenas altas o áreas secas cuando se busca optimizar el presupuesto.",
      },
      {
        question: "¿Hacen cocinas a medida en Quito, Valles y otras ciudades de Ecuador?",
        answer:
          "Sí. Realizamos medición, diseño, fabricación e instalación en Quito, Cumbayá, Tumbaco, Sangolquí y Valle de los Chillos. Para otras ciudades de Ecuador coordinamos cotización, fabricación y envío seguro de módulos.",
      },
      {
        question: "¿Cómo se calcula el precio de una cocina integral a medida?",
        answer:
          "El presupuesto se calcula según distribución (lineal, en L, en U o con isla), medidas exactas, elección de material (MDP estándar o RH tropical), tipo de herrajes y acabados. Envíanos tus medidas referenciales en el formulario para recibir una proforma sin costo.",
      },
    ],
  },
  closets: {
    title:
      "Clósets y Walking Closets a Medida en Quito y Ecuador | MDP Estándar y RH Tropical | Muebles Maldonado",
    description:
      "Especialistas en clósets modernos, walking closets y roperos a medida en Quito, Valles y Ecuador. Fabricación en MDP estándar y RH tropical resistente a la humedad con puertas corredizas o batientes y garantía directa de fábrica.",
    keywords: [
      "closets modernos quito",
      "closets a medida ecuador",
      "walking closets quito",
      "roperos de melamina ecuador",
      "closets en mdp estandar",
      "closets en rh tropical",
      "puertas para closet quito",
      "fabricantes de closets ecuador",
      "closets cumbayá y tumbaco",
      "vestidores a medida quito",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introHtmlText:
      "Creamos clósets empotrados, walking closets y vestidores a medida en Quito, Valles y Ecuador. Ofrecemos fabricación en MDP estándar y RH tropical resistente a la humedad, con puertas corredizas, abatibles o diseños abiertos que maximizan cada centímetro.",
    highlights: [
      "Opciones en MDP estándar (ambientes secos) y RH tropical (zonas con humedad o cercanía a baños)",
      "Distribución interior personalizada: cajoneras, zapateras, maleteros y colgadores dobles",
      "Asesoría técnica, toma de medidas e instalación directa en Quito y cobertura en Ecuador",
    ],
    faqs: [
      {
        question: "¿Cuándo usar RH tropical y cuándo MDP estándar en un clóset?",
        answer:
          "El MDP estándar funciona muy bien en dormitorios secos y ventilados. Recomendamos RH tropical en walking closets junto al baño principal, viviendas en zonas húmedas (como Costa, Oriente o valles húmedos) o paredes con riesgo de condensación.",
      },
      {
        question: "¿Fabrican puertas corredizas, batientes y clósets abiertos?",
        answer:
          "Sí. Diseñamos puertas corredizas con rieles de aluminio, puertas batientes con bisagras de cierre lento y walking closets abiertos con opciones de espejos e iluminación LED.",
      },
      {
        question: "¿Incluyen toma de medidas e instalación en Quito y otras ciudades?",
        answer:
          "En Quito y Valles realizamos medición en sitio, fabricación e instalación completa. Para provincias de Ecuador ofrecemos asesoría por plano/medidas y envío embalado listo para instalación.",
      },
    ],
  },
  dormitorio: {
    title:
      "Muebles de Dormitorio Modernos en Quito y Ecuador | Camas, Cómodas y Veladores | Muebles Maldonado",
    description:
      "Compra y cotiza muebles de dormitorio modernos en Quito y todo Ecuador: camas lineales, camas juveniles, literas, cómodas y veladores en melamina y madera con envío e instalación directa de fábrica.",
    keywords: [
      "muebles de dormitorio quito",
      "camas modernas ecuador",
      "juegos de dormitorio quito",
      "comodas y veladores ecuador",
      "literas modernas quito",
      "camas de melamina ecuador",
      "comprar muebles de dormitorio online ecuador",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introHtmlText:
      "En Muebles Maldonado fabricamos camas lineales modernas, literas, cómodas y veladores para hogares de Quito y todo Ecuador. Diseños contemporáneos con acabados cálidos, medidas estándar o a pedido y garantía directa de taller.",
    highlights: [],
    faqs: [],
  },
  sala: {
    title:
      "Muebles de Sala Modernos en Quito y Ecuador | Muebles de TV, Aparadores y Mesas | Muebles Maldonado",
    description:
      "Encuentra muebles de sala modernos en Quito y Ecuador: muebles y paneles de TV, aparadores y credenzas, mesas de centro y recibidores en melamina Pelikano con acabados contemporáneos y entrega en fábrica.",
    keywords: [
      "muebles de sala quito",
      "muebles de tv modernos ecuador",
      "centros de entretenimiento quito",
      "aparadores y credenzas ecuador",
      "mesas de centro modernas quito",
      "recibidores modernos ecuador",
      "comprar muebles de sala ecuador",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introHtmlText:
      "Diseñamos muebles de sala modernos pensados para departamentos y casas en Quito y todo Ecuador: muebles de TV, aparadores, credenzas, mesas de centro y recibidores con líneas limpias y alta durabilidad.",
    highlights: [],
    faqs: [],
  },
  oficina: {
    title:
      "Muebles de Oficina y Home Office en Quito y Ecuador | Escritorios, Libreros y Archivadores | Muebles Maldonado",
    description:
      "Equipa tu oficina o estudio en casa con escritorios modernos, libreros y archivadores en melamina de alta resistencia. Fabricación directa en Quito con envíos e instalación en Ecuador.",
    keywords: [
      "muebles de oficina quito",
      "escritorios modernos ecuador",
      "escritorios home office quito",
      "libreros de melamina ecuador",
      "archivadores de oficina quito",
      "estaciones de trabajo ecuador",
      "comprar escritorio online ecuador",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introHtmlText:
      "Optimiza tu productividad con escritorios modernos para home office, libreros y archivadores fabricados en Quito para empresas y hogares de todo el Ecuador. Melamina resistente con opciones personalizadas en color y medida.",
    highlights: [],
    faqs: [],
  },
};

export const SUBCATEGORY_SEO: Record<string, SubcategorySeoEntry> = {
  "camas-lineales": {
    title: "Camas Lineales Modernas en Quito y Ecuador | 2, 2½ y 3 Plazas | Muebles Maldonado",
    description:
      "Camas lineales modernas en Quito y todo Ecuador en 2 plazas, 2 plazas y media y 3 plazas. Estructuras reforzadas en melamina Pelikano y madera con acabados cálidos y envío directo de fábrica.",
    keywords: [
      "camas lineales quito",
      "camas modernas 2 plazas ecuador",
      "camas 2 plazas y media quito",
      "camas king 3 plazas ecuador",
      "camas de melamina quito",
      "comprar cama moderna ecuador",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Camas lineales de diseño contemporáneo disponibles en 2 plazas, 2 plazas y media y 3 plazas. Fabricación directa en Quito con acabados personalizables y envíos coordinados a todo Ecuador.",
    coverageNote: "Entrega e instalación en Quito y Valles · Envíos a todo Ecuador",
    faqs: [
      {
        question: "¿En qué tamaños de colchón fabrican las camas lineales?",
        answer:
          "Trabajamos principalmente en 2 plazas, 2 plazas y media (Queen) y 3 plazas (King). También podemos fabricar medidas especiales bajo pedido.",
      },
      {
        question: "¿Puedo elegir otro color de melamina para mi cama?",
        answer:
          "Sí. Cada modelo puede personalizarse con tonos Pelikano, Masisa o Edimca para combinar con tu dormitorio.",
      },
    ],
  },
  "camas-juveniles": {
    title: "Camas Juveniles Modernas en Quito y Ecuador | 1 y 1½ Plazas | Muebles Maldonado",
    description:
      "Camas juveniles modernas y funcionales en Quito y todo Ecuador. Diseños compactos para habitaciones juveniles con opciones de almacenamiento y acabados personalizables.",
    keywords: [
      "camas juveniles quito",
      "camas juveniles modernas ecuador",
      "camas 1 plaza y media quito",
      "dormitorios juveniles ecuador",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Camas juveniles funcionales y resistentes pensadas para aprovechar mejor cada espacio del dormitorio. Personalizables en medida y color desde nuestra fábrica en Quito para todo Ecuador.",
    coverageNote: "Fabricación bajo pedido en Quito · Envíos a todo Ecuador",
    faqs: [],
  },
  literas: {
    title: "Literas Modernas en Melamina y Madera en Quito y Ecuador | Muebles Maldonado",
    description:
      "Literas modernas y seguras en 1 plaza y 1 plaza y media en Quito y todo Ecuador. Estructura reforzada con escalera y barandas para dormitorios infantiles y juveniles.",
    keywords: [
      "literas modernas quito",
      "literas de madera ecuador",
      "camas literas 1 plaza y media quito",
      "literas infantiles ecuador",
      "comprar litera ecuador",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Literas reforzadas que optimizan el espacio vertical con seguridad y diseño limpio. Disponibles en 1 plaza y 1 plaza y media con acabados personalizables en Quito y envíos en Ecuador.",
    coverageNote: "Instalación profesional en Quito y Valles · Envíos a provincias",
    faqs: [],
  },
  comodas: {
    title: "Cómodas Modernas de Dormitorio en Quito y Ecuador | Cajoneras con Rieles | Muebles Maldonado",
    description:
      "Cómodas y cajoneras modernas en melamina en Quito y Ecuador. Amplios cajones con rieles telescópicos, distintos anchos y colores personalizables directos de fábrica.",
    keywords: [
      "comodas modernas quito",
      "cajoneras de dormitorio ecuador",
      "comodas de melamina quito",
      "comodas 6 cajones ecuador",
      "comprar comoda quito",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Cómodas y cajoneras con rieles telescópicos en distintos anchos y acabados de melamina para mantener tu dormitorio ordenado. Fabricadas en Quito con entrega en todo Ecuador.",
    coverageNote: "Disponible en múltiples anchos y colores · Entrega en Quito y Ecuador",
    faqs: [],
  },
  veladores: {
    title: "Veladores Modernos en Quito y Ecuador | Mesas de Noche de Melamina | Muebles Maldonado",
    description:
      "Veladores modernos y mesas de noche en melamina en Quito y Ecuador. Diseños compactos y funcionales en varios tonos madera y neutros directos de fábrica.",
    keywords: [
      "veladores modernos quito",
      "mesas de noche ecuador",
      "veladores de melamina quito",
      "veladores flotantes y con cajones ecuador",
      "comprar velador quito",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Veladores contemporáneos fabricados en Quito en múltiples acabados Pelikano y Masisa. Ideales para combinar con nuestras camas lineales y cómodas en todo Ecuador.",
    coverageNote: "Entrega rápida en Quito y Valles · Envíos a Ecuador",
    faqs: [],
  },
  "muebles-tv": {
    title: "Muebles de TV y Centros de Entretenimiento en Quito y Ecuador | Muebles Maldonado",
    description:
      "Muebles de TV modernos, racks y paneles flotantes en Quito y todo Ecuador. Varios anchos (140 a 180 cm o a medida), gestión de cables y acabados en melamina de alta calidad.",
    keywords: [
      "muebles de tv quito",
      "centros de entretenimiento ecuador",
      "rack para tv moderno quito",
      "muebles tv flotantes ecuador",
      "paneles tv melamina quito",
      "comprar mueble de tv ecuador",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Muebles de TV y centros de entretenimiento en anchos de 140 a 180 cm y fabricación a medida. Orden, pasacables limpios y acabados modernos para salas en Quito y todo Ecuador.",
    coverageNote: "Modelos desde 140 cm hasta 180 cm · Personalización de medida y color",
    faqs: [
      {
        question: "¿Sirven para televisores de 55, 65 o 75 pulgadas?",
        answer:
          "Sí. Según el ancho del mueble (140, 150, 160 o 180 cm) recomendamos elegir un ancho superior al televisor; además podemos fabricarlo más largo a pedido.",
      },
    ],
  },
  aparadores: {
    title: "Aparadores y Credenzas Modernas en Quito y Ecuador | Muebles de Sala | Muebles Maldonado",
    description:
      "Aparadores y credenzas modernas en melamina en Quito y Ecuador. Soluciones de almacenaje elegantes de 90 a 180 cm para sala y comedor con envío directo de taller.",
    keywords: [
      "aparadores modernos quito",
      "credenzas de sala ecuador",
      "buffet moderno quito",
      "muebles aparadores melamina ecuador",
      "comprar aparador quito",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Aparadores y credenzas contemporáneas de 90 a 180 cm con amplio espacio de almacenamiento y acabados cálidos. Fabricados en Quito con envíos a todo Ecuador.",
    coverageNote: "Anchos de 90 a 180 cm · Fabricación directa en Quito",
    faqs: [],
  },
  "mesas-de-centro": {
    title: "Mesas de Centro Modernas en Quito y Ecuador | Melamina de Alta Calidad | Muebles Maldonado",
    description:
      "Mesas de centro modernas para sala en Quito y todo Ecuador. Diseños minimalistas en tonos madera y blanco con acabados resistentes al uso diario.",
    keywords: [
      "mesas de centro quito",
      "mesas de centro modernas ecuador",
      "mesas de sala melamina quito",
      "comprar mesa de centro ecuador",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Mesas de centro de líneas limpias para salas modernas y departamentos en Quito y Ecuador. Superficies fáciles de limpiar y variedad de colores bajo pedido.",
    coverageNote: "Acabados personalizables · Envíos en Quito y todo Ecuador",
    faqs: [],
  },
  recibidores: {
    title: "Recibidores y Consolas Modernas en Quito y Ecuador | Entrada de Hogar | Muebles Maldonado",
    description:
      "Recibidores y muebles de entrada modernos de bajo perfil en Quito y todo Ecuador. Optimiza pasillos y recibidores con acabados contemporáneos directos de fábrica.",
    keywords: [
      "recibidores modernos quito",
      "consolas de entrada ecuador",
      "muebles recibidores melamina quito",
      "recibidor minimalista ecuador",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Recibidores estilizados de poca profundidad ideales para entradas de casas y departamentos en Quito y todo Ecuador.",
    coverageNote: "Diseños compactos de 25 a 30 cm de fondo · Envíos a Ecuador",
    faqs: [],
  },
  "mesas-auxiliares": {
    title: "Mesas Auxiliares Modernas en Quito y Ecuador | Muebles Maldonado",
    description:
      "Mesas auxiliares modernas y funcionales en Quito y todo Ecuador. Acabados resistentes en melamina con entrega directa de fábrica.",
    keywords: [
      "mesas auxiliares quito",
      "mesas auxiliares modernas ecuador",
      "mesitas laterales sala quito",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Mesas auxiliares versátiles para complementar tu sala con acabados duraderos fabricados en Quito para todo Ecuador.",
    coverageNote: "Personalizables en color y medida",
    faqs: [],
  },
  escritorios: {
    title: "Escritorios Modernos y Home Office en Quito y Ecuador | Muebles Maldonado",
    description:
      "Escritorios modernos para oficina y home office en Quito y todo Ecuador. Medidas de 120 a 160 cm en melamina resistente con acabados contemporáneos y fabricación a medida.",
    keywords: [
      "escritorios modernos quito",
      "escritorios home office ecuador",
      "escritorios de oficina quito",
      "escritorios de melamina ecuador",
      "escritorios juveniles estudio quito",
      "comprar escritorio ecuador",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Escritorios funcionales de 120 a 160 cm diseñados para estudio, teletrabajo y oficinas modernas en Quito y todo Ecuador. Fabricación robusta en melamina de alta calidad.",
    coverageNote: "Anchos de 120 a 160 cm · Opciones a medida para empresas y hogar",
    faqs: [
      {
        question: "¿Fabrican escritorios en medidas especiales para oficina o teletrabajo?",
        answer:
          "Sí. Además de los modelos estándar de 120 a 160 cm, fabricamos escritorios en L, estaciones múltiples y medidas personalizadas para oficinas en Quito y Ecuador.",
      },
    ],
  },
  libreros: {
    title: "Libreros y Estanterías Modernas en Quito y Ecuador | Muebles Maldonado",
    description:
      "Libreros modernos, estanterías y repisas modulares en melamina en Quito y Ecuador. Diversas alturas y anchos para oficina, estudio y sala.",
    keywords: [
      "libreros modernos quito",
      "estanterias de melamina ecuador",
      "repisas modulares quito",
      "libreros de oficina ecuador",
      "comprar librero quito",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Libreros y estanterías modulares en distintas alturas (90 a 190 cm) y anchos para organizar libros, carpetas y decoración en Quito y todo Ecuador.",
    coverageNote: "Variedad de alturas y colores · Envíos coordinados a Ecuador",
    faqs: [],
  },
  archivadores: {
    title: "Archivadores de Oficina en Melamina en Quito y Ecuador | Muebles Maldonado",
    description:
      "Archivadores modernos en melamina para oficina y estudio en Quito y Ecuador. Diferentes alturas, capacidad de almacenamiento y acabados corporativos.",
    keywords: [
      "archivadores de oficina quito",
      "archivadores en melamina ecuador",
      "muebles archivadores quito",
      "almacenamiento oficina ecuador",
      "comprar archivador quito",
      ...BASE_ECUADOR_KEYWORDS,
    ],
    introText:
      "Archivadores funcionales y duraderos para mantener documentos y suministros en orden en oficinas y home office de Quito y todo Ecuador.",
    coverageNote: "Modelos bajos, medianos y altos · Opciones para empresas",
    faqs: [],
  },
  comedores: {
    title: "Mesas de Comedor Modernas en Quito y Ecuador | Muebles Maldonado",
    description:
      "Mesas de comedor modernas fabricadas en Quito y todo Ecuador con acabados duraderos y diseño contemporáneo.",
    keywords: ["mesas de comedor quito", "comedores modernos ecuador", ...BASE_ECUADOR_KEYWORDS],
    introText:
      "Mesas de comedor con diseño limpio y estructura resistente fabricadas en Quito para todo Ecuador.",
    coverageNote: "Fabricación directa de taller",
    faqs: [],
  },
};
