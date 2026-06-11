import { PRODUCTOS } from "@/features/menu/data/productos";
import type { Pedido } from "../types";

export interface TotalesPedido {
  mila: number;
  miga: number;
  coca: number;
  total: number;
  unidades: number;
}

export function calcularTotales(pedido: Pedido): TotalesPedido {
  const mila = pedido.mila * PRODUCTOS.mila.precio;
  const miga = pedido.miga * PRODUCTOS.miga.precio;
  const coca = pedido.coca * PRODUCTOS.coca.precio;
  return {
    mila,
    miga,
    coca,
    total: mila + miga + coca,
    unidades: pedido.mila + pedido.miga + pedido.coca,
  };
}
