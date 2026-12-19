
import { EstrategiaDescuento } from "./estrategia_descuento";

export class DescuentoFijo implements EstrategiaDescuento{
   readonly descuento:number

    constructor(descuento:number){
        if (descuento <= 0) {
            throw new Error("decuento incorrecto")
        }
        this.descuento = descuento;
    }

    calcularDescuento(subtotal: number): number{
        if (this.descuento >= subtotal) {
            throw new Error("descuento incorrecto")
        }
        return this.descuento
        
        
    }

}