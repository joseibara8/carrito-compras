import { Calzado } from "./app/core/models/Calzado";
import { Ropa } from "./app/core/models/Ropa";
import { Carrito } from "./app/core/servicies/carrito";
import { DescuentoPorcentaje } from "./app/core/strategies/descuento_porcentaje";
import { DescuentoFijo } from "./app/core/strategies/descuento_fijo";
import { SinDescuento } from "./app/core/strategies/sin_descuento";
import { log } from "console";




const tenis = new Calzado("1", "Tenis Runner", 1200, 10, 42,"verde");
const playera = new Ropa("2", "Playera Básica", 350, 15, "M","algodon")


const carrito = new Carrito([]);



carrito.agregarProducto(tenis, 1);
carrito.agregarProducto(playera, 5);
carrito.agregarProducto(playera, 5);

console.log( carrito.getcantidad_de_productos());
