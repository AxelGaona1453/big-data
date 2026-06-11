export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
  abiertaPorDefecto?: boolean;
}

export const PREGUNTAS_FRECUENTES: PreguntaFrecuente[] = [
  {
    pregunta: "¿Cómo hago el pedido?",
    respuesta:
      "¡Es súper fácil! Usá nuestra calculadora de arriba para elegir cuántos querés, tocás el botón de WhatsApp y se te abrirá un chat directo con Amin con tu pedido ya redactado. ¡Solo le das a enviar!",
    abiertaPorDefecto: true,
  },
  {
    pregunta: "¿Dónde y cuándo se entregan?",
    respuesta:
      "Entregamos principalmente de lunes a viernes en el patio principal del instituto durante los recreos. Si estás en los alrededores, escribinos y coordinamos un punto de encuentro intermedio.",
  },
  {
    pregunta: "¿Qué métodos de pago aceptan?",
    respuesta:
      "Aceptamos Mercado Pago (transferencias por alias/CVU) y efectivo al momento de la entrega. Te recomendamos abonar por Mercado Pago para hacer la entrega aún más rápida.",
  },
];
