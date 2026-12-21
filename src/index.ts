import { Calzado } from "./app/core/models/Calzado";
import { Ropa } from "./app/core/models/Ropa";
import { Carrito } from "./app/core/servicies/carrito";
import { DescuentoPorcentaje } from "./app/core/strategies/descuento_porcentaje";
import { DescuentoFijo } from "./app/core/strategies/descuento_fijo";
import { SinDescuento } from "./app/core/strategies/sin_descuento";




const tenis = new Calzado("1", "Tenis Runner", 1200, 10, 42,"verde");
const playera = new Ropa("2", "Playera Básica", 350, 15, "M","algodon")


const carrito = new Carrito([]);


carrito.agregarProducto(tenis, 1);
carrito.agregarProducto(tenis, 1);
carrito.agregarProducto(playera, 2);


console.log("Items en carrito:", carrito.getitems());
console.log("Subtotal:", carrito.calcularSubtotal());
console.log("Total sin estrategia:", carrito.calcularTotal());


carrito.cambiarEstrategiaDescuento(new DescuentoPorcentaje(10));
console.log("Total con 10%:", carrito.calcularTotal());

carrito.cambiarEstrategiaDescuento(new DescuentoFijo(200));
console.log("Total con $200 fijo:", carrito.calcularTotal());

carrito.cambiarEstrategiaDescuento(new SinDescuento());
console.log("Total con SinDescuento:", carrito.calcularTotal());