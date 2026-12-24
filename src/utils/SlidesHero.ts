export interface SlideData {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
  tag: string;
  categoryChip?: string;
  whatsappText?: string;
}

export const slides: SlideData[] = [
  {
    id: 0,
    title: "TENDENCIAS 2027",
    description: "Diseño contemporáneo, texturas naturales y calidez en cada espacio. Descubre muebles a medida que transforman tu hogar.",
    image: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798134887/d1nbqpdtziim6vaijryi_wrpm7u.webp",
    link: "/productos",
    tag: "Diseño & Estilo",
    categoryChip: "Colección 2027",
    whatsappText: "Hola Muebles Maldonado, me interesa conocer sus diseños de muebles a medida y las nuevas tendencias 2027.",
  },
  {
    id: 1,
    title: "COCINAS MODERNAS",
    description: "Diseño ergonómico, distribución inteligente y acabados duraderos fabricados a medida.",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1781539487/cocina1_of01fb.webp",
    link: "/cocina",
    tag: "Cocinas a Medida",
    categoryChip: "Cocinas",
    whatsappText: "Hola Muebles Maldonado, quiero cotizar el diseño y fabricación de una cocina a medida.",
  },
  {
    id: 2,
    title: "CLOSETS & VESTIDORES",
    description: "Distribución personalizada que une diseño, confort y máxima capacidad de almacenaje.",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1786233952/bedroom_yoik6m.webp",
    link: "/closets",
    tag: "Nuevos Diseños",
    categoryChip: "Clósets",
    whatsappText: "Hola Muebles Maldonado, quisiera cotizar un clóset o walking clóset a medida.",
  },
  {
    id: 3,
    title: "DORMITORIOS",
    description: "Camas lineales modernas con veladores flotantes y estructuras reforzadas.",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1781540970/dormitorio2_bs2vfn.webp",
    link: "/dormitorio",
    tag: "Confort y Estilo",
    categoryChip: "Dormitorio",
    whatsappText: "Hola Muebles Maldonado, me interesa cotizar una cama o mobiliario para dormitorio.",
  },
  {
    id: 4,
    title: "CENTROS DE TV Y SALA",
    description: "Paneles flotantes, repisas lineales y acabados contemporáneos para tu sala.",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1781542056/muebletv1_zgzn5p.webp",
    link: "/sala",
    tag: "Decoración de Sala",
    categoryChip: "Sala",
    whatsappText: "Hola Muebles Maldonado, quiero cotizar un centro de entretenimiento o panel de TV.",
  },
  {
    id: 5,
    title: "OFICINA & HOME OFFICE",
    description: "Estaciones de trabajo, escritorios y libreros funcionales para tu productividad.",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1781542733/oficina1_nninpw.webp",
    link: "/oficina",
    tag: "Home Office",
    categoryChip: "Oficina",
    whatsappText: "Hola Muebles Maldonado, me interesa cotizar un escritorio o mobiliario de oficina.",
  },
  {
    id: 6,
    title: "DISEÑO EN CADA DETALLE",
    description: "Texturas que inspiran, acabados que distinguen y materiales de calidad para crear muebles únicos a tu medida.",
    image: "https://res.cloudinary.com/dwvruzkll/image/upload/v1798135704/s0zn1yeidzwiagrgkm8q_bqacj1.webp",
    link: "/catalogo-colores",
    tag: "Materiales & Acabados",
    categoryChip: "Calidad Premium",
    whatsappText: "Hola Muebles Maldonado, me gustaría conocer sus materiales, colores y acabados para fabricar un mueble a medida.",
  },
];
