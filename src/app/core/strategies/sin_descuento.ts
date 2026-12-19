
import { EstrategiaDescuento } from "./estrategia_descuento";

export class SinDescuento implements EstrategiaDescuento{
  

calcularDescuento(subtotal: number): number {
    return 0;
}
}