"use client";

import {
  STOCK_MAXIMO,
  useStockSimulado,
  type EstadoStock,
} from "../hooks/useStockSimulado";

export function BannerUrgencia() {
  // Rango inicial original de miga: 10-18.
  // El valor SSR (15) es el que mostraba el HTML estático original.
  const stockMiga = useStockSimulado({
    valorInicialSSR: 15,
    inicialMin: 10,
    inicialMax: 18,
  });

  return (
    <section className="urgency-banner">
      <div className="urgency-container">
        <div className="urgency-icon-box">
          <span className="urgency-pulse-dot"></span>
          <span className="urgency-emoji">⚡</span>
        </div>
        <div className="urgency-content">
          <p className="urgency-title">¡Aviso diario en tiempo real!</p>
          <p className="urgency-text">
            Ya salieron los sándwiches de hoy. Tanda limitada.{" "}
            <strong className="highlight-yellow">¡Se agotan rápido!</strong>
          </p>
        </div>
        <div className="urgency-stock-wrapper">
          <div className="stock-displays-row">
            <DisplayStock etiqueta="🧀 Miga:" estado={stockMiga} activo />
          </div>
        </div>
      </div>
    </section>
  );
}

function DisplayStock({
  etiqueta,
  estado,
  activo,
}: {
  etiqueta: string;
  estado: EstadoStock;
  activo: boolean;
}) {
  return (
    <div className={`stock-display${activo ? " stock-display-active" : ""}`}>
      <span className="stock-label">{etiqueta}</span>
      <div className="stock-progress-container">
        <div
          className="stock-progress-bar"
          style={{ width: `${estado.porcentaje}%` }}
        ></div>
      </div>
      <span className="stock-count">
        <strong className={estado.destello ? "highlight-yellow" : undefined}>
          {estado.stock}
        </strong>{" "}
        / {STOCK_MAXIMO} u.
      </span>
    </div>
  );
}
