"use client";

import Image from "next/image";
import { PRODUCTOS } from "@/features/menu/data/productos";
import { formatCurrency } from "@/shared/lib/format";
import { usePedido } from "../hooks/usePedido";
import { StepperMini } from "./StepperMini";
import { ResumenPedido } from "./ResumenPedido";

export function SeccionPedido() {
  const { pedido, totales, linkWhatsApp, sumar, restar } = usePedido();
  const { miga } = PRODUCTOS;

  return (
    <section id="calculator" className="menu-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">El Menú</span>
          <h2 className="section-title">Armá tu Pedido</h2>
          <p className="section-subtitle">
            Elegí cuántos sánguches de miga querés para hoy. ¡Todo preparado
            fresco y en el día!
          </p>
        </div>

        <div className="menu-products-grid">
          {/* Sánguche de Miga */}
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
