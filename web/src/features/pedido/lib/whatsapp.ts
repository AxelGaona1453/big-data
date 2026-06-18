import { WHATSAPP_NUMBER } from "@/shared/config";
import { formatCurrency } from "@/shared/lib/format";
import type { Pedido } from "../types";
import type { TotalesPedido } from "./calculos";

/** Link del CTA "Pedir directo por WhatsApp" del hero */
export const LINK_WHATSAPP_DIRECTO = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola Amin, quiero hacer un pedido!",
)}`;

/** Genera el link wa.me con el mensaje pre-armado del pedido */
export function construirLinkPedido(
  pedido: Pedido,
  totales: TotalesPedido,
): string {
  let mensaje = "Hola Amin! Quiero hacer un pedido:\n";

  if (pedido.miga > 0) {
    mensaje += `• ${pedido.miga} Sánguche${pedido.miga > 1 ? "s" : ""} de Miga ($${formatCurrency(totales.miga)} ARS)\n`;
  }

  mensaje += `\nTotal a abonar: $${formatCurrency(totales.total)} ARS.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}
