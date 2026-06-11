"use client";

import { useEffect, useRef, useState } from "react";

export const STOCK_MAXIMO = 30;

export interface EstadoStock {
  stock: number;
  porcentaje: number;
  /** true durante los 800ms del destello amarillo tras cada actualización */
  destello: boolean;
}

interface Opciones {
  /**
   * Valor que se renderiza en el servidor. El valor real se sortea recién al
   * montar en el cliente: si se sorteara en el server habría mismatch de
   * hidratación (el HTML estático y el primer render del cliente diferirían).
   */
  valorInicialSSR: number;
  inicialMin: number;
  inicialMax: number;
}

// Réplica de initStockSimulation() de app.js: arranca en un valor aleatorio
// y baja una unidad cada 20-70 segundos mientras quede más de 2.
export function useStockSimulado({
  valorInicialSSR,
  inicialMin,
  inicialMax,
}: Opciones): EstadoStock {
  const [stock, setStock] = useState(valorInicialSSR);
  const [destello, setDestello] = useState(false);
  const stockRef = useRef(valorInicialSSR);

  useEffect(() => {
    let cancelado = false;
    let timerBaja: ReturnType<typeof setTimeout> | undefined;
    let timerDestello: ReturnType<typeof setTimeout> | undefined;

    const actualizarStock = (valor: number) => {
      stockRef.current = valor;
      setStock(valor);
      setDestello(true);
      if (timerDestello) clearTimeout(timerDestello);
      timerDestello = setTimeout(() => {
        if (!cancelado) setDestello(false);
      }, 800);
    };

    const programarBaja = () => {
      const delay = (Math.floor(Math.random() * 50) + 20) * 1000;
      timerBaja = setTimeout(() => {
        if (cancelado) return;
        if (stockRef.current > 2) {
          actualizarStock(stockRef.current - 1);
          programarBaja();
        }
      }, delay);
    };

    // El sorteo inicial va en un timeout(0) para no hacer setState sincrónico
    // dentro del cuerpo del efecto (regla react-hooks/set-state-in-effect)
    const timerInicial = setTimeout(() => {
      if (cancelado) return;
      actualizarStock(
        Math.floor(Math.random() * (inicialMax - inicialMin + 1)) + inicialMin,
      );
      programarBaja();
    }, 0);

    return () => {
      cancelado = true;
      clearTimeout(timerInicial);
      if (timerBaja) clearTimeout(timerBaja);
      if (timerDestello) clearTimeout(timerDestello);
    };
  }, [inicialMin, inicialMax]);

  return { stock, porcentaje: (stock / STOCK_MAXIMO) * 100, destello };
}
