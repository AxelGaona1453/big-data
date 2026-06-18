import type { StaticImageData } from "next/image";

export type ProductoId = "miga";

export interface Producto {
  id: ProductoId;
  nombre: string;
  descripcion: string;
  /** Precio por unidad en ARS */
  precio: number;
  imagen?: StaticImageData;
  imagenAlt?: string;
}
