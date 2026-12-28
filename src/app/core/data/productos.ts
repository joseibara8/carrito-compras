import { Producto } from "../models/Producto";
import { Calzado } from "../models/Calzado";

export const CATALOGO_PRODUCTOS: Producto[] = [
  new Calzado("1", "Tenis Adidas Negro", 1200, 9, 8, "negros"),
  new Calzado("2", "Tenis Nike Blanco", 1800, 6, 9, "blancos"),
  new Calzado("3", "Botas Timberland negro", 2400, 4, 8, "negro"),
  new Calzado("4", "Tenis Puma Azul", 1450, 8, 7, "azul"),
];