import test from "node:test";
import assert from "node:assert/strict";
import {
  extractModelCode,
  getCommercialProductName,
  normalizeColorCompareKey,
  normalizeColorLabel,
  normalizeSizeLabel,
} from "../src/utils/product-name";
import {
  extractDrawerCount,
  getFilterRule,
  getHeightBucket,
  getWidthBucket,
} from "../src/utils/filter-config";
import {
  buildProductPath,
} from "../src/utils/product-variants";

test("getCommercialProductName elimina códigos internos y conserva acabados naturales", () => {
  assert.equal(
    getCommercialProductName("Modular auxiliar M304 - Blanco"),
    "Modular auxiliar blanco",
  );
  assert.equal(
    getCommercialProductName("Cama clásica M131 - Bellota"),
    "Cama clásica Bellota",
  );
  assert.equal(
    getCommercialProductName("Litera M220 - Blanco - Blanco"),
    "Litera blanco",
  );
  assert.equal(
    getCommercialProductName("Mueble de Tv M255 - Coñac"),
    "Mueble de TV Coñac",
  );
  assert.equal(
    getCommercialProductName("Cama lineal M100", {
      color: "Rovere",
      appendColorIfMissing: true,
    }),
    "Cama lineal Rovere",
  );
  assert.equal(
    getCommercialProductName(" Escritorio M336 "),
    "Escritorio",
  );
});

test("extractModelCode obtiene código desde nombre, sku o slug", () => {
  assert.equal(extractModelCode("Cama clásica M131"), "M131");
  assert.equal(extractModelCode("DOR-CC-M131-F"), "M131");
  assert.equal(extractModelCode("librero-m354"), "M354");
  assert.equal(extractModelCode("Escritorio moderno"), null);
});

test("normalizeColorLabel y normalizeSizeLabel unifican duplicados y typos", () => {
  assert.equal(normalizeColorLabel("Wengue"), "Wengué");
  assert.equal(normalizeColorLabel("wengué"), "Wengué");
  assert.equal(
    normalizeColorCompareKey("Wengue"),
    normalizeColorCompareKey("Wengué"),
  );
  assert.equal(normalizeSizeLabel("2 Plazas"), "2 plazas");
  assert.equal(normalizeSizeLabel("1000 × 172 × 30 cm"), "100 × 172 × 30 cm");
});

test("buildProductPath prioriza el slug persistido sobre el nombre comercial limpio", () => {
  assert.equal(
    buildProductPath(
      "dormitorio",
      "camas-lineales",
      "Cama clásica Bellota",
      "Bellota",
      "cama-clasica-m131",
    ),
    "/dormitorio/camas-lineales/cama-clasica-m131?color=bellota",
  );
});

test("filter-config retorna reglas por subcategoría y rangos seguros", () => {
  assert.ok(getFilterRule(["camas-lineales"]).enabledFacets.includes("sizes"));
  assert.ok(getFilterRule([], "comodas").enabledFacets.includes("widths"));
  assert.ok(getFilterRule([], "libreros").enabledFacets.includes("heights"));
  assert.equal(getWidthBucket(1000), null);
  assert.equal(getWidthBucket(120), "101 a 140 cm");
  assert.equal(getHeightBucket(172), "Más de 150 cm");
  assert.equal(
    extractDrawerCount("Cómoda de Melamina M161 | 6 Cajones con Rieles"),
    "6 cajones",
  );
  assert.equal(
    extractDrawerCount("Cajonera de color blanco. Cuenta con tres cajones."),
    "3 cajones",
  );
});
