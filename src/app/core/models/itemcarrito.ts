import { Producto } from "./Producto";

export class ItemCarrito{
    readonly producto:Producto
    protected _cantidad: number

    constructor(producto:Producto,cantidad:number){
        if (cantidad <= 0) {
            throw new Error("la cantidad debe ser mayor a 0")
        }
        this._cantidad = cantidad
        this.producto = producto
    }

    get cantidad():number{
        return this._cantidad;
    }
    calcularSubtotal(): number{
        return this.producto.precio * this._cantidad
    }
    cambiarCantidad(nuevaCantidad: number): void{
        if (nuevaCantidad <= 0) {
            throw new Error("la cantidad debe ser mayor a 0")
        }
        this._cantidad = nuevaCantidad
    }
}