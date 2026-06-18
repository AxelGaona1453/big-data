import sanguchesMiga from "../../../../public/sanguches_miga.png";
import type { Producto, ProductoId } from "../types";

// Única fuente de verdad de productos y precios.
export const PRODUCTOS: Record<ProductoId, Producto> = {
  miga: {
    id: "miga",
    nombre: "Sánguche de Miga",
    descripcion: "El clásico de Jamón & Queso, húmedo, tierno y hecho en el día.",
    precio: 2000,
    imagen: sanguchesMiga,
    imagenAlt: "Sánguches de Miga Clásicos",
  },
};
