import test from "node:test";
import assert from "node:assert/strict";
import {
  categorias,
  getCategoryCounts,
  getDailySeed,
  getUniqueProjectImages,
  proyectos,
  proyectosBanos,
  proyectosClosets,
  proyectosCocina,
  proyectosDormitorio,
  proyectosMueblesAMedida,
  proyectosOficina,
  proyectosPorCategoria,
  proyectosPuertas,
  proyectosSala,
  resolveCategoryParam,
  shuffleProjects,
} from "@/utils/proyectos";

test("todos los proyectos tienen IDs únicos, secuenciales y campos válidos", () => {
  const ids = new Set<number>();

  assert.ok(proyectos.length > 0, "Debe existir al menos un proyecto");

  for (let i = 0; i < proyectos.length; i++) {
    const proyecto = proyectos[i];
    assert.ok(!ids.has(proyecto.id), `ID duplicado: ${proyecto.id}`);
    ids.add(proyecto.id);
    assert.equal(proyecto.id, i + 1, `ID fuera de secuencia en índice ${i}`);

    assert.ok(
      proyecto.title.trim().length > 0,
      `Título vacío en ID ${proyecto.id}`,
    );
    assert.match(
      proyecto.mainImg,
      /^https:\/\//,
      `mainImg inválida en ID ${proyecto.id}`,
    );
    for (const img of proyecto.gallery) {
      assert.match(img, /^https:\/\//, `gallery inválida en ID ${proyecto.id}`);
    }
  }
});

test("cada módulo de categoría contiene únicamente su categoría", () => {
  assert.ok(proyectosCocina.every((p) => p.category === "Cocina"));
  assert.ok(proyectosDormitorio.every((p) => p.category === "Dormitorio"));
  assert.ok(proyectosClosets.every((p) => p.category === "Clósets"));
  assert.ok(proyectosSala.every((p) => p.category === "Sala"));
  assert.ok(proyectosOficina.every((p) => p.category === "Oficina"));
  assert.ok(proyectosBanos.every((p) => p.category === "Baños"));
  assert.ok(proyectosPuertas.every((p) => p.category === "Puertas"));
  assert.ok(
    proyectosMueblesAMedida.every((p) => p.category === "Muebles a medida"),
  );

  const totalByCategory =
    proyectosPorCategoria.Cocina.length +
    proyectosPorCategoria.Dormitorio.length +
    proyectosPorCategoria["Clósets"].length +
    proyectosPorCategoria.Sala.length +
    proyectosPorCategoria.Oficina.length +
    proyectosPorCategoria["Baños"].length +
    proyectosPorCategoria.Puertas.length +
    proyectosPorCategoria["Muebles a medida"].length;

  assert.equal(totalByCategory, proyectos.length);
  assert.deepEqual(categorias, [
    "Todos",
    "Cocina",
    "Dormitorio",
    "Clósets",
    "Sala",
    "Oficina",
    "Baños",
    "Puertas",
    "Muebles a medida",
  ]);
});

test("shuffleProjects es determinista por semilla, no muta y no pierde elementos", () => {
  const originalIds = proyectos.map((p) => p.id);
  const firstRun = shuffleProjects(proyectos, 12345);
  const secondRun = shuffleProjects(proyectos, 12345);
  const differentSeed = shuffleProjects(proyectos, 67890);

  // No muta el arreglo original
  assert.deepEqual(
    proyectos.map((p) => p.id),
    originalIds,
  );

  // Determinista para la misma semilla
  assert.deepEqual(
    firstRun.map((p) => p.id),
    secondRun.map((p) => p.id),
  );

  // Conserva todos los elementos sin duplicados
  assert.equal(firstRun.length, proyectos.length);
  assert.equal(new Set(firstRun.map((p) => p.id)).size, proyectos.length);

  // Cambia el orden con otra semilla
  assert.notDeepEqual(
    firstRun.map((p) => p.id),
    differentSeed.map((p) => p.id),
  );
  assert.notDeepEqual(
    firstRun.map((p) => p.id),
    originalIds,
  );
});

test("helpers de categorías e imágenes funcionan correctamente", () => {
  const counts = getCategoryCounts(proyectos);
  assert.equal(counts.Todos, proyectos.length);
  assert.equal(
    counts.Cocina +
      counts.Dormitorio +
      counts["Clósets"] +
      counts.Sala +
      counts.Oficina +
      counts["Baños"] +
      counts.Puertas +
      counts["Muebles a medida"],
    proyectos.length,
  );

  assert.equal(resolveCategoryParam(null), "Todos");
  assert.equal(resolveCategoryParam("  cocina "), "Cocina");
  assert.equal(resolveCategoryParam("closets"), "Clósets");
  assert.equal(resolveCategoryParam("Clósets"), "Clósets");
  assert.equal(resolveCategoryParam("banos"), "Baños");
  assert.equal(resolveCategoryParam("Baños"), "Baños");
  assert.equal(resolveCategoryParam("muebles-a-medida"), "Muebles a medida");
  assert.equal(resolveCategoryParam("puertas"), "Puertas");
  assert.equal(resolveCategoryParam("invalida"), "Todos");

  assert.equal(getDailySeed(new Date("2026-12-24T15:00:00Z")), 20261224);

  const unique = getUniqueProjectImages({
    id: 999,
    title: "Test",
    category: "Sala",
    mainImg: "https://example.com/a.webp",
    gallery: ["https://example.com/a.webp", "https://example.com/b.webp"],
  });
  assert.deepEqual(unique, [
    "https://example.com/a.webp",
    "https://example.com/b.webp",
  ]);
});
