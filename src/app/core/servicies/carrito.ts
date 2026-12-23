import { ItemCarrito } from "../models/itemcarrito";
import { EstrategiaDescuento } from "../strategies/estrategia_descuento";
import { Producto } from "../models/Producto";

export class Carrito {
  private items: ItemCarrito[];
  private estrategiaDescuento?: EstrategiaDescuento;

  constructor(items: ItemCarrito[]) {
    this.items = items;
  }

  agregarProducto(producto: Producto, cantidad: number): void {
    let itemsExistente: ItemCarrito | undefined;
    if (cantidad <= 0) {
      throw new Error("cantidad incorrecta");
    }

    for (const items of this.items) {
      if (items.producto.id === producto.id) {
        itemsExistente = items;
        break;
      }
    }
    if (itemsExistente) {
      const nuevaCantidad = itemsExistente.cantidad + cantidad;

      if (nuevaCantidad > producto.stock) {
        throw new Error("no hay tantas unidades");
      }

      itemsExistente.cambiarCantidad(nuevaCantidad);
    } else {
      if (cantidad > producto.stock) {
        throw new Error("no hay tantas unidades");
      }
      const nuevoitems = new ItemCarrito(producto, cantidad);
      this.items.push(nuevoitems);
    }
  }

  eliminarProducto(productoId: string): void {
    this.items = this.items.filter((items) => items.producto.id !== productoId);
  }

  cambiarEstrategiaDescuento(estrategia: EstrategiaDescuento): void {
    this.estrategiaDescuento = estrategia;
  }


  calcularSubtotal(): number {
    let subtotal = 0;

    for (let i = 0; i < this.items.length; i++) {
      const element = this.items[i];
      subtotal += element.calcularSubtotal();
    }

    return subtotal;
  }
  calcularTotal(): number {
    const subtotal = this.calcularSubtotal();
    let descuento = this.estrategiaDescuento?.calcularDescuento(subtotal);
    if (descuento === undefined) {
      descuento = 0;
    }
    const total = subtotal - descuento;
    return total;
  }

  getitems():readonly ItemCarrito[]{
    return this.items
  }
  getcantidad_de_productos(): number {
  let resultado: number = 0;
  for (const item of this.items) {
    resultado += item.cantidad;
  }
  return resultado;
}
}
