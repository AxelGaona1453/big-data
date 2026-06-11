"use client";

import { useEffect, useState } from "react";
import {
  STOCK_MAXIMO,
  useStockSimulado,
  type EstadoStock,
} from "../hooks/useStockSimulado";

// Alterna entre Milas y Migas cada 10s, igual que initStockCarousel() original
const INTERVALO_ROTACION_TABS = 10000;

type TabStock = "mila" | "miga";

export function BannerUrgencia() {
  const [tab, setTab] = useState<TabStock>("mila");
  const [reinicios, setReinicios] = useState(0);

  // Rangos iniciales originales: milanesa 8-14, miga 10-18.
  // Los valores SSR (8 y 15) son los que mostraba el HTML estático original.
  const stockMila = useStockSimulado({
    valorInicialSSR: 8,
    inicialMin: 8,
    inicialMax: 14,
  });
  const stockMiga = useStockSimulado({
    valorInicialSSR: 15,
    inicialMin: 10,
    inicialMax: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTab((t) => (t === "mila" ? "miga" : "mila"));
    }, INTERVALO_ROTACION_TABS);
    return () => clearInterval(timer);
  }, [reinicios]);

  const elegirTab = (nuevoTab: TabStock) => {
    setTab(nuevoTab);
    setReinicios((r) => r + 1);
  };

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
          <div className="stock-toggle-wrapper">
            <div className="stock-toggle-buttons">
              <button
                type="button"
                className={`stock-toggle-btn${tab === "mila" ? " active" : ""}`}
                onClick={() => elegirTab("mila")}
              >
                🥩 Milas
              </button>
              <button
                type="button"
                className={`stock-toggle-btn${tab === "miga" ? " active" : ""}`}
                onClick={() => elegirTab("miga")}
              >
                🧀 Migas
              </button>
            </div>
          </div>

          <div className="stock-displays-row">
            <DisplayStock
              etiqueta="🥩 Milanesa:"
              estado={stockMila}
              activo={tab === "mila"}
            />
            <DisplayStock
              etiqueta="🧀 Miga:"
              estado={stockMiga}
              activo={tab === "miga"}
            />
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
