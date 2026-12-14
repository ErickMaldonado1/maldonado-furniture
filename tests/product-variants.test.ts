import test from "node:test";
import assert from "node:assert/strict";
import {
  buildProductPath,
  formatPriceEC,
  getDiscountedPrice,
  getProductColorVariants,
  resolveColorHex,
  resolveColorTexture,
} from "../src/utils/product-variants";
import type { ProductWithRelations } from "../src/types/product-service";

function makeProduct(
  overrides: Partial<ProductWithRelations> = {},
): ProductWithRelations {
  return {
    id: "prod-1",
    name: "Mueble TV Aura",
    slug: "mueble-tv-aura",
    sku: "TV-001",
    description: "Mueble TV en melamina",
    price: 400,
    discount: 10,
    deliveryDays: 8,
    isFlashDeal: false,
    isActive: true,
    category: "Sala",
    subcategory: "Muebles TV",
    colors: ["Nogal", "Blanco"],
    styles: ["Moderno"],
    materials: ["Melamina"],
    createdAt: new Date("2026-01-01T00:00:00Z"),
    updatedAt: new Date("2026-01-01T00:00:00Z"),
    variants: [],
    images: [],
    ...overrides,
  };
}

test("getDiscountedPrice aplica descuento y maneja valores nulos", () => {
  assert.equal(getDiscountedPrice(400, 10), 360);
  assert.equal(getDiscountedPrice(400, 0), 400);
  assert.equal(getDiscountedPrice(400, null), 400);
});

test("formatPriceEC formatea consistentemente con dos decimales", () => {
  const formatted = formatPriceEC(1250.5);
  assert.match(formatted, /1[.,]250[.,]50/);
});

test("buildProductPath construye rutas limpias con o sin color", () => {
  assert.equal(
    buildProductPath("Sala", "Muebles TV", "Mueble TV Aura"),
    "/sala/muebles-tv/mueble-tv-aura",
  );
  assert.equal(
    buildProductPath("Sala", "Muebles TV", "Mueble TV Aura", "Roble natural"),
    "/sala/muebles-tv/mueble-tv-aura?color=roble-natural",
  );
});

test("getProductColorVariants prioriza variantId y color, y aísla hover cuando hay fotos por color", () => {
  const product = makeProduct({
    variants: [
      {
        id: "var-nogal",
        name: "Mueble TV Aura - Nogal",
        sku: "TV-NOG",
        thickness: 18,
        color: "Nogal",
        material: "Melamina",
        price: 420,
        sizeLabel: "180 cm",
        dimensionLabel: null,
        productId: "prod-1",
        dimensions: { id: "d1", width: 180, height: 50, depth: 35 },
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "var-blanco",
        name: "Mueble TV Aura - Blanco",
        sku: "TV-BLA",
        thickness: 18,
        color: "Blanco",
        material: "Melamina",
        price: 400,
        sizeLabel: "180 cm",
        dimensionLabel: null,
        productId: "prod-1",
        dimensions: { id: "d2", width: 180, height: 50, depth: 35 },
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
    images: [
      {
        id: "img-1",
        url: "https://res.cloudinary.com/demo/image/upload/nogal-1.webp",
        publicId: "nogal-1",
        color: "Nogal",
        productId: "prod-1",
        variantId: "var-nogal",
        createdAt: new Date(),
      },
      {
        id: "img-2",
        url: "https://res.cloudinary.com/demo/image/upload/nogal-2.webp",
        publicId: "nogal-2",
        color: "Nogal",
        productId: "prod-1",
        variantId: null,
        createdAt: new Date(),
      },
      {
        id: "img-3",
        url: "https://res.cloudinary.com/demo/image/upload/blanco-1.webp",
        publicId: "blanco-1",
        color: "Blanco",
        productId: "prod-1",
        variantId: "var-blanco",
        createdAt: new Date(),
      },
    ],
  });

  const options = getProductColorVariants(product);
  assert.equal(options.length, 2);

  assert.equal(options[0].color, "Nogal");
  assert.equal(options[0].primaryImage, "https://res.cloudinary.com/demo/image/upload/nogal-1.webp");
  assert.equal(options[0].secondaryImage, "https://res.cloudinary.com/demo/image/upload/nogal-2.webp");
  assert.equal(options[0].hasDedicatedImage, true);

  assert.equal(options[1].color, "Blanco");
  assert.equal(options[1].primaryImage, "https://res.cloudinary.com/demo/image/upload/blanco-1.webp");
  // Blanco solo tiene 1 foto, por lo que NO debe mostrar foto de Nogal en hover
  assert.equal(options[1].secondaryImage, null);
});

test("resolveColorTexture y resolveColorHex normalizan variantes sin guiones ni tildes", () => {
  const texture = resolveColorTexture("Roble natural");
  assert.ok(texture && texture.includes("roble-natural"));

  const hex = resolveColorHex("Castano");
  assert.equal(hex, "#5C4033");
});
