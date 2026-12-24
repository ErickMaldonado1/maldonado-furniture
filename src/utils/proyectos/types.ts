export const categorias = [
  "Todos",
  "Cocina",
  "Dormitorio",
  "Clósets",
  "Sala",
  "Oficina",
  "Baños",
  "Puertas",
  "Muebles a medida",
] as const;

export type CategoriaFiltro = (typeof categorias)[number];
export type CategoriaProyecto = Exclude<CategoriaFiltro, "Todos">;

export interface Proyecto {
  id: number;
  title: string;
  category: CategoriaProyecto;
  mainImg: string;
  gallery: string[];
}

export type ProyectoSinCategoria = Omit<Proyecto, "category">;
