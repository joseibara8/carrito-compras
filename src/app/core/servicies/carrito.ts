import { ItemCarrito } from "../models/itemcarrito";
import { EstrategiaDescuento } from "../strategies/estrategia_descuento";
import { Producto } from "../models/Producto";

export class Carrito {
  private item: ItemCarrito[];
  private estrategiaDescuento?: EstrategiaDescuento;

  constructor(item: ItemCarrito[]) {
    this.item = item;
  }

  agregarProducto(producto: Producto, cantidad: number): void {
    let itemExistente: ItemCarrito | undefined;
    if (cantidad <= 0) {
      throw new Error("cantidad incorrecta");
    }

    for (const item of this.item) {
      if (item.producto.id === producto.id) {
        itemExistente = item;
        break;
      }
    }
    if (itemExistente) {
      const nuevaCantidad = itemExistente.cantidad + cantidad;

      if (nuevaCantidad > producto.stock) {
        throw new Error("no hay tantas unidades");
      }

      itemExistente.cambiarCantidad(nuevaCantidad);
    } else {
      if (cantidad > producto.stock) {
        throw new Error("no hay tantas unidades");
      }
      const nuevoItem = new ItemCarrito(producto, cantidad);
      this.item.push(nuevoItem);
    }
  }

  eliminarProducto(productoId: string): void {
    this.item = this.item.filter((item) => item.producto.id !== productoId);
  }

  cambiarEstrategiaDescuento(estrategia: EstrategiaDescuento): void {
    this.estrategiaDescuento = estrategia;
  }

  
  calcularSubtotal(): number {
    let subtotal = 0;

    for (let i = 0; i < this.item.length; i++) {
      const element = this.item[i];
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

  getItem():readonly ItemCarrito[]{
    return this.item
  }
}
