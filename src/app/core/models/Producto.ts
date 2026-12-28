  export abstract class Producto {
  readonly id: string;
  readonly nombre: string;
  protected _precio: number;
  protected _stock: number;

  constructor(id: string, nombre: string, precio: number, stock: number) {
     if (stock < 0) {
        throw new Error("la cantidad de stock debe ser mayor a cero");
      }
      if (precio <= 0) {
         throw new Error("la cantidad de precio debe ser mayor a cero");
      }
      this.id = id;
      this.nombre = nombre;
      this._precio = precio;
      this._stock = stock;
  }
  get stock(): number {
    return this._stock;
  }
  get precio(): number {
    return this._precio;
  }
  cambiarPrecio(nuevoPrecio:number):void{
   if (nuevoPrecio <= 0) {
      throw new Error("la cantidad deve ser mayor a cero");
   }
    this._precio = nuevoPrecio
  }

}


