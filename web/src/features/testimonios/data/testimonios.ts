export interface Testimonio {
  /** Texto con comillas incluidas, como en el sitio original */
  texto: string;
  iniciales: string;
  nombre: string;
  etiqueta: string;
  colorClase: "user-color-1" | "user-color-2" | "user-color-3";
  destacado?: boolean;
}

export const TESTIMONIOS: Testimonio[] = [
  {
    texto:
      '"Están tremendos. El pan de miga re tierno y bien cargado de jamón y queso. Por $2000 es la mejor opción para almorzar rico en el recreo sin gastar de más."',
    iniciales: "SR",
    nombre: "Leo M",
    etiqueta: "Ganador de la copa del mundo",
    colorClase: "user-color-1",
  },
  {
    texto:
      '"Pedimos sándwiches de miga para una tarde de estudio grupal en la biblioteca y nos salvaron. Amin nos los trajo al toque y bien frescos. El jamón y queso es un viaje de ida."',
    iniciales: "JM",
    nombre: "Lautaro A",
    etiqueta: "TDSM",
    colorClase: "user-color-2",
  },
  {
    texto:
      '"Son riquísimos y súper higiénicos. Vienen bien envueltos y fríos. Les compro casi todas las semanas cuando me quedo a cursar doble turno."',
    iniciales: "CF",
    nombre: "Matias S",
    etiqueta: "TDSM",
    colorClase: "user-color-3",
    destacado: true,
  },
];
