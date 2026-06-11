import type { StaticImageData } from "next/image";
import { PRODUCTOS } from "@/features/menu/data/productos";

export interface HeroSlide {
  id: "mila" | "miga";
  /** Primera parte del título; lo resaltado va en un <span> subrayado */
  tituloInicio: string;
  tituloResaltado: string;
  subtitulo: string;
  precio: number;
  overlayTitulo: string;
  overlayDesc: string;
  imagen: StaticImageData;
  imagenAlt: string;
  etiquetaIndicador: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "mila",
    tituloInicio: "Los más crujientes, sabrosos y ",
    tituloResaltado: "del día",
    subtitulo:
      "Sándwiches de milanesa súper abundantes con lechuga y tomate en pan francés tierno. ¡Hechos hoy para salvar tu almuerzo en el instituto!",
    precio: PRODUCTOS.mila.precio,
    overlayTitulo: "¡El preferido!",
    overlayDesc: "Milanesa de Carne o Pollo",
    imagen: PRODUCTOS.mila.imagen!,
    imagenAlt: "Sándwiches de milanesa",
    etiquetaIndicador: "Ver Milanesa",
  },
  {
    id: "miga",
    tituloInicio: "Los más frescos, tiernos y ",
    tituloResaltado: "del día",
    subtitulo:
      "Sándwiches de miga 100% artesanales de Jamón y Queso premium. Hechos hoy para salvar tu almuerzo en el instituto.",
    precio: PRODUCTOS.miga.precio,
    overlayTitulo: "¡El clásico!",
    overlayDesc: "Miga de Jamón & Queso",
    imagen: PRODUCTOS.miga.imagen!,
    imagenAlt: "Sándwiches de miga",
    etiquetaIndicador: "Ver Miga",
  },
];
