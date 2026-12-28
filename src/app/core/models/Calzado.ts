import { Producto } from "./Producto";

export class Calzado extends Producto {
  readonly talla: number;
  readonly color: string;

  constructor(
    id: string,
    nombre: string,
    precio: number,
    stock: number,
    talla: number,
    color: string,
  ) {
    if (talla <= 0) {
        throw new Error("el calzado debe ser mayor a 0")
    }
    if (color.trim() === "") {
        throw new Error("Porfavor rellena el campo")
    }
    super(id, nombre, precio, stock);
    this.color = color;
    this.talla = talla;
  }
}
