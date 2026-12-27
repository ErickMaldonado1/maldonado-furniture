export const SHOP_CATEGORY_SLUGS = ["dormitorio", "sala", "oficina"] as const;
export type ShopCategorySlug = (typeof SHOP_CATEGORY_SLUGS)[number];

export const CUSTOM_SERVICE_SLUGS = ["cocina", "closets"] as const;
export type CustomServiceSlug = (typeof CUSTOM_SERVICE_SLUGS)[number];

export interface SubCategory {
  sub: string;
  label: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  description?: string;
}

export interface FeaturedCard {
  id: number;
  subcategory: string;
  badge: string;
  badgeColor: "brand";
  title: string;
  imageSrc: string;
  href: string;
}

export interface Category {
  label: string;
  slug: string;
  subcategories: SubCategory[];
  highlightedSub?: string;
  featuredContent: FeaturedCard[];
}

export interface MaterialOptionDetail {
  name: string;
  badge: string;
  description: string;
  idealFor: string[];
  highlighted?: boolean;
}

export interface CustomServicePage {
  label: string;
  slug: CustomServiceSlug;
  heroImage: string;
  heroAlt: string;
  badge: string;
  subtitle: string;
  features: Array<{ title: string; description: string }>;
  materialComparison: MaterialOptionDetail[];
  materials: string[];
  processSteps: Array<{ step: string; title: string; description: string }>;
  coverageAreas: string[];
}

export const customServices: CustomServicePage[] = [
  {
    label: "Cocina",
    slug: "cocina",
    heroImage:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769201198/cocina-page_hrwpwh.webp",
    heroAlt: "Cocinas integrales modernas a medida en Quito y Ecuador",
    badge: "Línea principal a medida",
    subtitle:
      "Diseñamos y fabricamos cocinas integrales personalizadas en MDP estándar y RH tropical resistente a la humedad, adaptadas al espacio y presupuesto de tu hogar en Quito y Ecuador.",
    features: [
      {
        title: "MDP estándar y RH tropical",
        description:
          "Te asesoramos para elegir entre MDP estándar o RH tropical según cada zona de la cocina, optimizando durabilidad e inversión.",
      },
      {
        title: "Herrajes de cierre lento",
        description:
          "Bisagras y rieles telescópicos de alto tráfico que garantizan apertura suave, silencio y larga vida útil.",
      },
      {
        title: "Distribución ergonómica",
        description:
          "Optimización del triángulo de trabajo: módulos altos, bajos, alacenas, islas y nichos exactos para electrodomésticos.",
      },
      {
        title: "Instalación en Quito y Ecuador",
        description:
          "Fabricación directa en Quito, instalación en Valles y envíos coordinados a otras ciudades de Ecuador.",
      },
    ],
    materialComparison: [
      {
        name: "RH Tropical (Resistente a la humedad)",
        badge: "Recomendado para zonas húmedas",
        description:
          "Tablero melamínico con tratamiento especial contra humedad y vapor de cocción. Máxima protección estructural para cocinas de alto uso.",
        idealFor: [
          "Muebles bajos, fregadero y zona de lavaplatos",
          "Áreas cercanas a horno, cocina y refrigeradora",
          "Departamentos o ciudades con clima húmedo en Ecuador",
        ],
        highlighted: true,
      },
      {
        name: "MDP Estándar",
        badge: "Excelente relación costo-beneficio",
        description:
          "Tablero de partículas de alta densidad con acabado melamínico duradero y fácil limpieza, disponible en amplia variedad de colores.",
        idealFor: [
          "Alacenas altas y módulos de almacenamiento en zonas secas",
          "Despensas, barras secas y proyectos con presupuesto optimizado",
          "Combinación estratégica junto con RH tropical en zonas de agua",
        ],
      },
    ],
    materials: [
      "MDP estándar (15 mm y 18 mm) — Pelikano, Masisa y Edimca",
      "RH tropical resistente a la humedad (15 mm y 18 mm)",
      "Cantos termoadheridos en PVC de alto espesor",
      "Bisagras y rieles telescópicos de cierre lento",
      "Acabados mate, maderados, texturizados y alto brillo",
      "Tiradores empotrados, perfil gola o aluminio anodizado",
    ],
    processSteps: [
      {
        step: "01",
        title: "Medición y diagnóstico",
        description:
          "Revisamos las medidas de tu espacio, puntos de agua, gas y electricidad.",
      },
      {
        step: "02",
        title: "Diseño y elección de material",
        description:
          "Definimos distribución funcional, colores y combinación ideal entre MDP estándar y RH tropical.",
      },
      {
        step: "03",
        title: "Fabricación en taller",
        description:
          "Corte milimétrico, enchapado termoadherido y armado con control de calidad directo.",
      },
      {
        step: "04",
        title: "Instalación final",
        description:
          "Montaje completo, nivelación y ajuste de puertas y cajones con garantía escrita.",
      },
    ],
    coverageAreas: [
      "Quito Norte y Sur",
      "Cumbayá y Tumbaco",
      "Valle de los Chillos",
      "Puembo y Pifo",
      "Coordinación a todo Ecuador",
    ],
  },
  {
    label: "Closets",
    slug: "closets",
    heroImage:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1786233952/bedroom_yoik6m.webp",
    heroAlt: "Clósets y walking closets modernos a medida en Quito y Ecuador",
    badge: "Línea principal a medida",
    subtitle:
      "Creamos clósets empotrados, walking closets y vestidores personalizados en MDP estándar y RH tropical que aprovechan cada centímetro con diseño contemporáneo.",
    features: [
      {
        title: "MDP estándar y RH tropical",
        description:
          "Fabricamos en ambos materiales: MDP estándar para dormitorios secos y RH tropical para áreas cercanas a baños o climas húmedos.",
      },
      {
        title: "Distribución 100% personalizada",
        description:
          "Colgadores dobles, cajoneras internas, zapateras, maleteros y módulos pensados según tu ropa y accesorios.",
      },
      {
        title: "Puertas batientes o corredizas",
        description:
          "Sistemas corredizos con riel de aluminio silencioso o puertas abatibles con bisagras de cierre suave.",
      },
      {
        title: "Garantía e instalación",
        description:
          "Medición, fabricación e instalación directa en Quito y Valles, con asesoría para proyectos en todo Ecuador.",
      },
    ],
    materialComparison: [
      {
        name: "MDP Estándar",
        badge: "Ideal para dormitorios secos",
        description:
          "Tablero melamínico de alta densidad con gran estabilidad estructural y amplia gama de tonos maderados y neutros.",
        idealFor: [
          "Clósets empotrados en dormitorios principales y juveniles",
          "Roperos y vestidores en ambientes ventilados y secos",
          "Proyectos residenciales con excelente equilibrio precio-calidad",
        ],
        highlighted: true,
      },
      {
        name: "RH Tropical (Resistente a la humedad)",
        badge: "Protección extra contra humedad",
        description:
          "Recomendado cuando el clóset comparte pared con duchas, baños principales o se instala en zonas de mayor humedad ambiental.",
        idealFor: [
          "Walking closets integrados o contiguos al baño máster",
          "Viviendas en zonas húmedas (Costa, Oriente o valles húmedos)",
          "Módulos interiores donde se busca máxima vida útil",
        ],
      },
    ],
    materials: [
      "MDP estándar (15 mm y 18 mm) — Pelikano, Masisa y Edimca",
      "RH tropical resistente a la humedad (15 mm y 18 mm)",
      "Rieles telescópicos reforzados para cajoneras",
      "Sistemas corredizos en aluminio anodizado",
      "Barras de colgado metálicas de alta carga",
      "Opciones con espejo e iluminación LED integrada",
    ],
    processSteps: [
      {
        step: "01",
        title: "Toma de medidas",
        description:
          "Analizamos alto, ancho, profundidad y ubicación de puertas, ventanas o columnas.",
      },
      {
        step: "02",
        title: "Propuesta interior y material",
        description:
          "Organizamos cajones, repisas y colgadores eligiendo entre MDP estándar y RH tropical.",
      },
      {
        step: "03",
        title: "Producción a medida",
        description:
          "Cortes computarizados y acabados limpios en el tono que mejor combine con tu habitación.",
      },
      {
        step: "04",
        title: "Montaje y entrega",
        description:
          "Instalación precisa y verificación de alineación en cada puerta, riel y gaveta.",
      },
    ],
    coverageAreas: [
      "Quito Norte y Sur",
      "Cumbayá y Tumbaco",
      "Valle de los Chillos",
      "Calderón y Pomasqui",
      "Coordinación a todo Ecuador",
    ],
  },
];

export const categories: Category[] = [
  {
    label: "Dormitorio",
    slug: "dormitorio",
    subcategories: [
      {
        sub: "camas-lineales",
        label: "Camas lineales",
        href: "/dormitorio/camas-lineales",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190706/cama-lineal_s686kh.webp",
        imageAlt: "Camas lineales modernas en melamina",
      },
      {
        sub: "camas-juveniles",
        label: "Camas juveniles",
        href: "/dormitorio/camas-juveniles",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190705/cama-juvenil_noxqes.webp",
        imageAlt: "Camas juveniles modernas",
      },
      {
        sub: "literas",
        label: "Literas",
        href: "/dormitorio/literas",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190708/litera_xirrrj.webp",
        imageAlt: "Literas en melamina y madera",
      },
      {
        sub: "comodas",
        label: "Cómodas",
        href: "/dormitorio/comodas",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190707/comoda_fkpkjv.webp",
        imageAlt: "Cómodas modernas para dormitorio",
      },
      {
        sub: "veladores",
        label: "Veladores",
        href: "/dormitorio/veladores",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190709/velador1_l8ken4.webp",
        imageAlt: "Veladores modernos en melamina",
      },
    ],
    highlightedSub: "dormitorio",
    featuredContent: [
      {
        badge: "Confort",
        badgeColor: "brand",
        title: "Muebles de dormitorio",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769201196/dormitorio-page_eojapw.webp",
        href: "/dormitorio",
        id: 0,
        subcategory: "",
      },
    ],
  },
  {
    label: "Sala",
    slug: "sala",
    subcategories: [
      {
        sub: "muebles-tv",
        label: "Muebles de TV",
        href: "/sala/muebles-tv",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190713/muebletv_vmoebu.webp",
        imageAlt: "Muebles de TV modernos",
      },
      {
        sub: "aparadores",
        label: "Aparadores y credenzas",
        href: "/sala/aparadores",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190710/aparador_ayliec.webp",
        imageAlt: "Aparadores y credenzas modernos",
      },
      {
        sub: "mesas-de-centro",
        label: "Mesas de centro",
        href: "/sala/mesas-de-centro",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190712/mesa-centro_cgbp9g.webp",
        imageAlt: "Mesas de centro modernas",
      },
      {
        sub: "recibidores",
        label: "Recibidores",
        href: "/sala/recibidores",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190713/recibidor_g2qukc.webp",
        imageAlt: "Recibidores modernos para entrada",
      },
    ],
    highlightedSub: "Sala y hogar",
    featuredContent: [
      {
        badge: "Tendencia",
        badgeColor: "brand",
        title: "Muebles de sala",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769201194/sala-page_svem3p.webp",
        href: "/sala",
        id: 0,
        subcategory: "",
      },
    ],
  },
  {
    slug: "oficina",
    label: "Oficina",
    subcategories: [
      {
        sub: "escritorios",
        label: "Escritorios",
        href: "/oficina/escritorios",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190718/escritorio_fhpios.webp",
        imageAlt: "Escritorios modernos para oficina y home office",
      },
      {
        sub: "libreros",
        label: "Libreros",
        href: "/oficina/libreros",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190719/librero_b25afx.webp",
        imageAlt: "Libreros y estanterías modernas",
      },
      {
        sub: "archivadores",
        label: "Archivadores",
        href: "/oficina/archivadores",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190718/archivador_clkja6.webp",
        imageAlt: "Archivadores en melamina para oficina",
      },
    ],
    highlightedSub: "oficina",
    featuredContent: [
      {
        badge: "Home Office",
        badgeColor: "brand",
        title: "Diseño profesional",
        imageSrc:
          "https://res.cloudinary.com/dwvruzkll/image/upload/v1769201200/oficina-page_jlagve.webp",
        href: "/oficina",
        id: 0,
        subcategory: "",
      },
    ],
  },
];

export const OPTIONAL_SUBCATEGORIES: Record<string, SubCategory[]> = {
  sala: [
    {
      sub: "mesas-auxiliares",
      label: "Mesas auxiliares",
      href: "/sala/mesas-auxiliares",
      imageSrc:
        "https://res.cloudinary.com/dwvruzkll/image/upload/v1769190716/mesa-auxiliar_nhyhcm.webp",
      imageAlt: "Mesas auxiliares para sala",
    },
  ],
};

export function isShopCategory(slug?: string | null): boolean {
  if (!slug) return false;
  return (SHOP_CATEGORY_SLUGS as readonly string[]).includes(
    slug.toLowerCase().trim(),
  );
}

export function isCustomServiceSlug(slug?: string | null): boolean {
  if (!slug) return false;
  return (CUSTOM_SERVICE_SLUGS as readonly string[]).includes(
    slug.toLowerCase().trim(),
  );
}

export function getAllowedSubcategoriesForCategory(
  categorySlug: string,
): string[] {
  const cat = categories.find(
    (c) => c.slug === categorySlug.toLowerCase().trim(),
  );
  if (!cat) return [];
  const base = cat.subcategories.map((s) => s.sub);
  const optional = (OPTIONAL_SUBCATEGORIES[cat.slug] || []).map((s) => s.sub);
  return [...base, ...optional];
}

export function getCategoryLabel(slug?: string | null): string {
  if (!slug) return "";
  const norm = slug.toLowerCase().trim();
  const cat = categories.find((c) => c.slug === norm);
  if (cat) return cat.label;
  const service = customServices.find((s) => s.slug === norm);
  if (service) return service.label;
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());
}

export function getSubcategoryLabel(
  categorySlug?: string | null,
  subSlug?: string | null,
): string {
  if (!subSlug) return "";
  const normSub = subSlug.toLowerCase().trim();
  const normCat = categorySlug?.toLowerCase().trim();

  const pool = normCat
    ? categories.filter((c) => c.slug === normCat)
    : categories;

  for (const cat of pool) {
    const found = cat.subcategories.find((s) => s.sub === normSub);
    if (found) return found.label;
    const opt = (OPTIONAL_SUBCATEGORIES[cat.slug] || []).find(
      (s) => s.sub === normSub,
    );
    if (opt) return opt.label;
  }

  return subSlug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());
}
