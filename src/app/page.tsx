"use client";

import { useState } from "react";
import { Carrito } from "./core/servicies/carrito";
import { CATALOGO_PRODUCTOS } from "./core/data/productos";
import { Producto } from "./core/models/Producto";
import { EstrategiaDescuento } from "./core/strategies/estrategia_descuento";
import { SinDescuento } from "./core/strategies/sin_descuento";
import { DescuentoPorcentaje } from "./core/strategies/descuento_porcentaje";
import { DescuentoFijo } from "./core/strategies/descuento_fijo";
import {} from "./carrito.css"

export default function Home() {
  const [carrito] = useState(() => new Carrito([]));
  const [, setVersion] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [descuentoActivo, setDescuentoActivo] = useState("ninguno");

  const actualizarVista = () => setVersion((v) => v + 1);

  const manejarAgregar = (producto: Producto) => {
    try {
      carrito.agregarProducto(producto, 1);
      setError(null);
      actualizarVista();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al agregar producto");
    }
  };

  const manejarEliminar = (productoId: string) => {
    carrito.eliminarProducto(productoId);
    setError(null);
    actualizarVista();
  };

  const manejarEstrategia = (tipo: string, estrategia: EstrategiaDescuento) => {
    carrito.cambiarEstrategiaDescuento(estrategia);
    setDescuentoActivo(tipo);
    setError(null);
    actualizarVista();
  };

  const subtotal = carrito.calcularSubtotal();
  let total = subtotal;
  let errorTotal: string | null = null;

  try {
    total = carrito.calcularTotal();
  } catch (err) {
    errorTotal = err instanceof Error ? err.message : "Error al calcular el total";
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
                        Cantidad: {item.cantidad} · Subtotal: ${item.calcularSubtotal()}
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
              <p className="label">Estrategia de descuento</p>
              <div className="strategy-group">
                <button
                  onClick={() => manejarEstrategia("ninguno", new SinDescuento())}
                  className={`btn btn-strategy ${descuentoActivo === "ninguno" ? "active" : ""}`}
                >
                  Sin descuento
                </button>
                <button
                  onClick={() => manejarEstrategia("porcentaje", new DescuentoPorcentaje(10))}
                  className={`btn btn-strategy ${descuentoActivo === "porcentaje" ? "active" : ""}`}
                >
                  10% OFF
                </button>
                <button
                  onClick={() => manejarEstrategia("fijo", new DescuentoFijo(200))}
                  className={`btn btn-strategy ${descuentoActivo === "fijo" ? "active" : ""}`}
                >
                  $200 fijo
                </button>
              </div>
            </div>

            {/* Resumen de totales */}
            <div className="summary">
              <p className="subtotal">Subtotal: ${subtotal}</p>
              <p className="total">Total: ${total}</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}