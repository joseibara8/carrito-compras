"use client";

import { useState } from "react";
import { Carrito } from "./core/servicies/carrito";
import { CATALOGO_PRODUCTOS } from "./core/data/productos";
import { Producto } from "./core/models/Producto";
import { SinDescuento } from "./core/strategies/sin_descuento";
import { DescuentoPorcentaje } from "./core/strategies/descuento_porcentaje";
import { DescuentoFijo } from "./core/strategies/descuento_fijo";
import "./carrito.css";
import { EstrategiaDescuento } from "./core/strategies/estrategia_descuento";

export default function Home() {
  const [carrito] = useState(() => new Carrito([]));
  const [, setVersion] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [descuentoSeleccionado, setDescuentoSeleccionado] = useState<
    "ninguno" | "porcentaje" | "fijo"
  >("ninguno");

  const actualizarVista = () => setVersion((v) => v + 1);

  const manejarAgregar = (producto: Producto) => {
    try {
      carrito.agregarProducto(producto, 1);
      setError(null);
      actualizarVista();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al agregar producto",
      );
    }
  };

  const manejarEliminar = (productoId: string) => {
    carrito.eliminarProducto(productoId);
    setError(null);
    actualizarVista();
  };

  const manejar_descuento = (
    tipo: "ninguno" | "porcentaje" | "fijo",
    estrategia: EstrategiaDescuento,
  ) => {
    carrito.cambiarEstrategiaDescuento(estrategia);
    setDescuentoSeleccionado(tipo);
    setError(null);
    actualizarVista();
  };

  const cantidad_de_productos = carrito.getcantidad_de_productos();
  let descuento = 0;
  let porcentaje = 0;
  switch (true) {
    case cantidad_de_productos >= 8:
      descuento = 1000;
      porcentaje = 25;
      break;
    case cantidad_de_productos >= 6:
      descuento = 800;
      porcentaje = 20;
      break;
    case cantidad_de_productos >= 4:
      descuento = 600;
      porcentaje = 15;
      break;
    case cantidad_de_productos >= 2:
      descuento = 400;
      porcentaje = 12;
      break;
    default:
      descuento = 200;
      porcentaje = 10;
      break;
  }
  const subtotal = carrito.calcularSubtotal();
  let total = subtotal;
  let errorTotal: string | null = null;

  try {
    total = carrito.calcularTotal();
  } catch (err) {
    errorTotal =
      err instanceof Error ? err.message : "Error al calcular el total";
  }

  return (
    <main className="page">
      <div className="container">
        <h1 className="title">Tienda — Motor de Carrito</h1>

        {(error || errorTotal) && (
          <div className="error-box">{error || errorTotal}</div>
        )}

        <div className="grid">
          {/* Columna 1: Catálogo de 4 productos */}
          <section className="card">
            <h2 className="card-title">Productos</h2>
            <div className="list">
              {CATALOGO_PRODUCTOS.map((producto) => (
                <div key={producto.id} className="item">
                  <div>
                    <p className="item-name">{producto.nombre}</p>
                    <p className="item-meta">
                      ${producto.precio} · Stock: {producto.stock}
                    </p>
                  </div>
                  <button
                    onClick={() => manejarAgregar(producto)}
                    className="btn btn-primary"
                  >
                    Agregar
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Columna 2: Carrito, descuentos y totales */}
          <section className="card">
            <h2 className="card-title">Mi carrito</h2>

            {carrito.getitems().length === 0 ? (
              <p className="empty-text">El carrito está vacío.</p>
            ) : (
              <div className="list">
                {carrito.getitems().map((item) => (
                  <div key={item.producto.id} className="item">
                    <div>
                      <p className="item-name">{item.producto.nombre}</p>
                      <p className="item-meta">
                        Cantidad: {item.cantidad} · Subtotal: $
                        {item.calcularSubtotal()}
                      </p>
                    </div>
                    <button
                      onClick={() => manejarEliminar(item.producto.id)}
                      className="btn btn-danger"
                    >
                      Quitar
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Selector de estrategia de descuento */}
            <div className="section-divider">
              <p className="label">cupones</p>
              <div className="strategy-group">
                <button
                  onClick={() => manejar_descuento("ninguno", new SinDescuento())}
                  className={`btn btn-strategy ${
                    descuentoSeleccionado === "ninguno" ? "active" : ""
                  }`}
                  aria-pressed={descuentoSeleccionado === "ninguno"}
                >
                  Sin descuento
                </button>
                <button
                  className={`btn btn-strategy ${
                    descuentoSeleccionado === "porcentaje" ? "active" : ""
                  }`}
                  onClick={() =>
                    manejar_descuento(
                      "porcentaje",
                      new DescuentoPorcentaje(porcentaje),
                    )
                  }
                  aria-pressed={descuentoSeleccionado === "porcentaje"}
                >
                  {porcentaje + "%"}
                </button>
                <button
                  className={`btn btn-strategy ${
                    descuentoSeleccionado === "fijo" ? "active" : ""
                  }`}
                  onClick={() =>
                    manejar_descuento("fijo", new DescuentoFijo(descuento))
                  }
                  aria-pressed={descuentoSeleccionado === "fijo"}
                >
                  {descuento + "$"}
                </button>
              </div>
            </div>

            {/* Resumen de totales */}
            <div className="summary">
              <p className="subtotal">Subtotal: {subtotal}$</p>
              <p className="total">Total: {total}$</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
