import { proyectosBanos } from "./banos";
import { proyectosClosets } from "./closets";
import { proyectosCocina } from "./cocina";
import { proyectosDormitorio } from "./dormitorio";
import { proyectosMueblesAMedida } from "./muebles-a-medida";
import { proyectosOficina } from "./oficina";
import { proyectosPuertas } from "./puertas";
import { proyectosSala } from "./sala";
import type { CategoriaProyecto, Proyecto } from "./types";

export { categorias } from "./types";
export type {
  CategoriaFiltro,
  CategoriaProyecto,
  Proyecto,
  ProyectoSinCategoria,
} from "./types";

export {
  getCategoryCounts,
  getDailySeed,
  getUniqueProjectImages,
  resolveCategoryParam,
  shuffleProjects,
} from "./helpers";

export {
  proyectosCocina,
  proyectosDormitorio,
  proyectosClosets,
  proyectosSala,
  proyectosOficina,
  proyectosBanos,
  proyectosMueblesAMedida,
  proyectosPuertas,
};

export const proyectosPorCategoria: Record<CategoriaProyecto, Proyecto[]> = {
  Cocina: proyectosCocina,
  Dormitorio: proyectosDormitorio,
  Clósets: proyectosClosets,
  Sala: proyectosSala,
  Oficina: proyectosOficina,
  Baños: proyectosBanos,
  "Muebles a medida": proyectosMueblesAMedida,
  Puertas: proyectosPuertas,
};

export const proyectos: Proyecto[] = [
  ...proyectosCocina,
  ...proyectosDormitorio,
  ...proyectosClosets,
  ...proyectosSala,
  ...proyectosOficina,
  ...proyectosBanos,
  ...proyectosMueblesAMedida,
  ...proyectosPuertas,
];
