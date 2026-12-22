import { describe, it, expect } from "vitest";
import { Carrito } from "../app/core/servicies/carrito";




describe("funcion calcular subtotal 1", () => {
  it("deberia de dar el subtotal del carrito", () => {
    const carrito = new Carrito([]);
    const resultado = carrito.calcularSubtotal();
    expect(resultado).toBe(0)
  });
});

