import {
  categorias,
  type CategoriaFiltro,
  type CategoriaProyecto,
  type Proyecto,
  type ProyectoSinCategoria,
} from "./types";

export function withCategory(
  category: CategoriaProyecto,
  items: readonly ProyectoSinCategoria[],
): Proyecto[] {
  return items.map((item) => ({
    ...item,
    category,
  }));
}

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getDailySeed(date: Date = new Date()): number {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  return year * 10000 + month * 100 + day;
}

export function shuffleProjects<T>(items: readonly T[], seed: number): T[] {
  const result = items.slice();
  const rand = createSeededRandom(seed);

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

export function getUniqueProjectImages(project: Proyecto): string[] {
  return Array.from(new Set([project.mainImg, ...project.gallery]));
}

function normalizeText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function resolveCategoryParam(raw: string | null): CategoriaFiltro {
  if (!raw) return "Todos";
  const normalized = normalizeText(raw).replace(/-/g, " ");
  const match = categorias.find(
    (cat) => normalizeText(cat).replace(/-/g, " ") === normalized,
  );
  return match ?? "Todos";
}

export function getCategoryCounts(
  items: readonly Proyecto[],
): Record<CategoriaFiltro, number> {
  const counts: Record<CategoriaFiltro, number> = {
    Todos: items.length,
    Cocina: 0,
    Dormitorio: 0,
    Clósets: 0,
    Sala: 0,
    Oficina: 0,
    Baños: 0,
    Puertas: 0,
    "Muebles a medida": 0,
  };

  for (const item of items) {
    counts[item.category] += 1;
  }

  return counts;
}
