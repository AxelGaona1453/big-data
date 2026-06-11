import type { StaticImageData } from "next/image";

export type ProductoId = "mila" | "miga" | "coca";

export interface Producto {
  id: ProductoId;
  nombre: string;
  descripcion: string;
  /** Precio por unidad en ARS */
  precio: number;
  /** Si no tiene imagen se muestra el placeholder (caso Coca-Cola) */
  imagen?: StaticImageData;
  imagenAlt?: string;
}
