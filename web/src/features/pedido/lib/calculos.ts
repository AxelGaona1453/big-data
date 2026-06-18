import { PRODUCTOS } from "@/features/menu/data/productos";
import type { Pedido } from "../types";

export interface TotalesPedido {
  miga: number;
  total: number;
  unidades: number;
}

export function calcularTotales(pedido: Pedido): TotalesPedido {
  const miga = pedido.miga * PRODUCTOS.miga.precio;
  return {
    miga,
    total: miga,
    unidades: pedido.miga,
  };
}
