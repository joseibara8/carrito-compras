import { Producto } from "./Producto";

export class Ropa extends Producto {
  readonly talla: "CH" | "M" | "G" | "EG";
  readonly material: string;

  constructor(
    id: string,
    nombre: string,
    precio: number,
    stock: number,
    talla: "CH" | "M" | "G" | "EG",
    material: string,
  ) {
    
    if (material.trim() === "") {
        throw new Error("El material no puede estar vacío.")
    }
    super(id, nombre, precio, stock);
    this.material = material;
    this.talla = talla;
  }
}
