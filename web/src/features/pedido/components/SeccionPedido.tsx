"use client";

import Image from "next/image";
import { PRODUCTOS } from "@/features/menu/data/productos";
import { formatCurrency } from "@/shared/lib/format";
import { usePedido } from "../hooks/usePedido";
import { StepperMini } from "./StepperMini";
import { ResumenPedido } from "./ResumenPedido";

export function SeccionPedido() {
  const { pedido, totales, linkWhatsApp, sumar, restar, elegirVariedad } =
    usePedido();
  const { mila, miga, coca } = PRODUCTOS;

  return (
    <section id="calculator" className="menu-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">El Menú</span>
          <h2 className="section-title">Armá tu Pedido</h2>
          <p className="section-subtitle">
            Elegí la cantidad de sánguches y bebidas para hoy. ¡Todo preparado
            fresco y en el día!
          </p>
        </div>

        <div className="menu-products-grid">
          {/* Producto 1: Sánguche de Milanesa */}
          <article className="menu-item-card">
            <div className="menu-item-image">
              <Image
                src={mila.imagen!}
                alt={mila.imagenAlt!}
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <span className="menu-item-badge">
                ${formatCurrency(mila.precio)} c/u
              </span>
            </div>
            <div className="menu-item-content">
              <h3 className="menu-item-name">{mila.nombre}</h3>
              <p className="menu-item-desc">{mila.descripcion}</p>

              <div className="type-selector-wrapper">
                <span className="control-label">Variedad:</span>
                <div className="type-selectors">
                  <button
                    type="button"
                    className={`type-btn${pedido.milaVariedad === "Carne" ? " active" : ""}`}
                    onClick={() => elegirVariedad("Carne")}
                  >
                    Carne
                  </button>
                  <button
                    type="button"
                    className={`type-btn${pedido.milaVariedad === "Pollo" ? " active" : ""}`}
                    onClick={() => elegirVariedad("Pollo")}
                  >
                    Pollo
                  </button>
                </div>
              </div>

              <div className="menu-item-controls">
                <span className="control-label">Cantidad:</span>
                <StepperMini
                  valor={pedido.mila}
                  nombreProducto="Milanesa"
                  onRestar={() => restar("mila")}
                  onSumar={() => sumar("mila")}
                />
              </div>
            </div>
          </article>

          {/* Producto 2: Sánguche de Miga */}
          <article className="menu-item-card">
            <div className="menu-item-image">
              <Image
                src={miga.imagen!}
                alt={miga.imagenAlt!}
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <span className="menu-item-badge">
                ${formatCurrency(miga.precio)} c/u
              </span>
            </div>
            <div className="menu-item-content">
              <h3 className="menu-item-name">{miga.nombre}</h3>
              <p className="menu-item-desc">{miga.descripcion}</p>

              <div className="menu-item-controls">
                <span className="control-label">Cantidad:</span>
                <StepperMini
                  valor={pedido.miga}
                  nombreProducto="Miga"
                  onRestar={() => restar("miga")}
                  onSumar={() => sumar("miga")}
                />
              </div>
            </div>
          </article>

          {/* Producto 3: Coca-Cola Chica */}
          <article className="menu-item-card">
            <div className="menu-item-image">
              <div className="coke-svg-placeholder">
                <span className="coke-emoji">🥤</span>
              </div>
              <span className="menu-item-badge">
                ${formatCurrency(coca.precio)} c/u
              </span>
            </div>
            <div className="menu-item-content">
              <h3 className="menu-item-name">{coca.nombre}</h3>
              <p className="menu-item-desc">{coca.descripcion}</p>

              <div
                className="menu-item-controls"
                style={{ marginTop: "auto", paddingTop: "1.5rem" }}
              >
                <span className="control-label">Cantidad:</span>
                <StepperMini
                  valor={pedido.coca}
                  nombreProducto="Coca"
                  onRestar={() => restar("coca")}
                  onSumar={() => sumar("coca")}
                />
              </div>
            </div>
          </article>
        </div>

        <ResumenPedido
          pedido={pedido}
          totales={totales}
          linkWhatsApp={linkWhatsApp}
        />
      </div>
    </section>
  );
}
