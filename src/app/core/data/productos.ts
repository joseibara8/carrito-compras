import { Producto } from "../models/Producto";
import { Calzado } from "../models/Calzado";

export const CATALOGO_PRODUCTOS: Producto[] = [
  new Calzado("1", "Tenis Adidas Negro", 1200, 10, 8, "negros"),
  new Calzado("2", "Tenis Nike Blanco", 1800, 6, 9, "blancos"),
  new Calzado("3", "Botas Timberland Café", 2400, 4, 8, "café"),
  new Calzado("4", "Tenis Puma Azul", 1450, 8, 7, "azul"),
];