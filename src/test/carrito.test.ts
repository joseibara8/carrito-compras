import { describe, it, expect } from "vitest";
import { Carrito } from "../app/core/servicies/carrito";
import { Calzado } from "../app/core/models/Calzado";



describe("funcion calcular subtotal 1", () => {
  it("deberia de dar el subtotal del carrito", () => {
    const tenis = new Calzado("1", "adidas",1200,10,8,"negros");
    const carrito = new Carrito([]);
    carrito.agregarProducto(tenis, 2);
    const resultado = carrito.calcularSubtotal();
    const items = Carrito
    expect(items.length).toBe(2)
    expect(resultado).toBe(2400)
  });
})

