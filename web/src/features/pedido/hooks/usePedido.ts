"use client";

import { useState } from "react";
import {
  CANTIDAD_MAXIMA,
  PEDIDO_INICIAL,
  type ItemPedido,
  type Pedido,
  type VariedadMila,
} from "../types";
import { calcularTotales } from "../lib/calculos";
import { construirLinkPedido } from "../lib/whatsapp";

export function usePedido() {
  const [pedido, setPedido] = useState<Pedido>(PEDIDO_INICIAL);

  const sumar = (item: ItemPedido) =>
    setPedido((p) =>
      p[item] >= CANTIDAD_MAXIMA ? p : { ...p, [item]: p[item] + 1 },
    );

  const restar = (item: ItemPedido) =>
    setPedido((p) => (p[item] <= 0 ? p : { ...p, [item]: p[item] - 1 }));

  const elegirVariedad = (variedad: VariedadMila) =>
    setPedido((p) => ({ ...p, milaVariedad: variedad }));

  const totales = calcularTotales(pedido);
  const linkWhatsApp =
    totales.unidades > 0 ? construirLinkPedido(pedido, totales) : null;

  return { pedido, totales, linkWhatsApp, sumar, restar, elegirVariedad };
}
