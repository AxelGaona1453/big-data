import sangucheMilanesa from "../../../../public/sanguche_milanesa.png";
import sanguchesMiga from "../../../../public/sanguches_miga.png";
import type { Producto, ProductoId } from "../types";

// Única fuente de verdad de productos y precios.
// (Antes los precios estaban duplicados entre index.html y app.js)
export const PRODUCTOS: Record<ProductoId, Producto> = {
  mila: {
    id: "mila",
    nombre: "Sánguche de Milanesa",
    descripcion:
      "Milanesa súper crujiente con lechuga fresca y tomate en pan francés tierno.",
    precio: 4000,
    imagen: sangucheMilanesa,
    imagenAlt: "Sánguche de Milanesa",
  },
  miga: {
    id: "miga",
    nombre: "Sánguche de Miga",
    descripcion: "El clásico de Jamón & Queso, húmedo, tierno y hecho en el día.",
    precio: 2000,
    imagen: sanguchesMiga,
    imagenAlt: "Sánguches de Miga Clásicos",
  },
  coca: {
    id: "coca",
    nombre: "Coca-Cola Chica",
    descripcion: "Lata o botellita bien helada para acompañar tu almuerzo.",
    precio: 1500,
  },
};
