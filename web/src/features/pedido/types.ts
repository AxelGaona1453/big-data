export type VariedadMila = "Carne" | "Pollo";

export interface Pedido {
  mila: number;
  milaVariedad: VariedadMila;
  miga: number;
  coca: number;
}

/** Productos con cantidad numérica dentro del pedido */
export type ItemPedido = "mila" | "miga" | "coca";

export const CANTIDAD_MAXIMA = 30;

export const PEDIDO_INICIAL: Pedido = {
  mila: 2,
  milaVariedad: "Carne",
  miga: 0,
  coca: 1,
};
