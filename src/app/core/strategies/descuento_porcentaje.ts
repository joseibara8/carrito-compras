import { EstrategiaDescuento } from "./estrategia_descuento";

export class DescuentoPorcentaje implements EstrategiaDescuento{
   readonly porcentaje:number

    constructor(porcentaje:number){
        if (porcentaje <= 0 || porcentaje > 100) {
            throw new Error("porcentaje incorrecto")
        }
        this.porcentaje = porcentaje;
    }

    calcularDescuento(subtotal: number): number{
        return subtotal * (this.porcentaje / 100)
    }

}