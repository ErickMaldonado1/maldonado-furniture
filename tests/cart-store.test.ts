import test from "node:test";
import assert from "node:assert/strict";
import { useCartStore } from "../src/store/cart-store";

test("useCartStore agrega, evita duplicados por variante y calcula totales", () => {
  useCartStore.getState().clearCart();

  useCartStore.getState().addToCart({
    id: "p1",
    name: "Mueble TV",
    price: 300,
    quantity: 1,
    variantId: "v-nogal",
    sku: "SKU-1",
    variantName: "Nogal",
    dimensions: "50x180x35cm",
    materials: "Melamina",
  });

  useCartStore.getState().addToCart({
    id: "p1",
    name: "Mueble TV",
    price: 300,
    quantity: 2,
    variantId: "v-nogal",
    sku: "SKU-1",
    variantName: "Nogal",
    dimensions: "50x180x35cm",
    materials: "Melamina",
  });

  useCartStore.getState().addToCart({
    id: "p1",
    name: "Mueble TV",
    price: 320,
    quantity: 1,
    variantId: "v-blanco",
    sku: "SKU-2",
    variantName: "Blanco",
    dimensions: "50x180x35cm",
    materials: "Melamina",
  });

  const state = useCartStore.getState();
  assert.equal(state.cart.length, 2);
  assert.equal(state.getTotalItems(), 4);
  assert.equal(state.getTotalPrice(), 1220);
  assert.equal(state.isInCart("p1", "v-nogal"), true);
  assert.equal(state.isInCart("p1", "v-inexistente"), false);

  state.updateQuantity("p1", "v-nogal", 99);
  assert.equal(useCartStore.getState().cart[0].quantity, 10);

  state.removeFromCart("p1", "v-nogal");
  assert.equal(useCartStore.getState().cart.length, 1);
});
