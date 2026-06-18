export interface Pedido {
  miga: number;
}

/** Productos con cantidad numérica dentro del pedido */
export type ItemPedido = "miga";

export const CANTIDAD_MAXIMA = 30;

export const PEDIDO_INICIAL: Pedido = {
  miga: 2,
};
