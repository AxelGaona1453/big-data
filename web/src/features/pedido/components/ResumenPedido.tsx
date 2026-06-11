"use client";

import { WhatsAppIcon } from "@/shared/ui/icons";
import { formatCurrency } from "@/shared/lib/format";
import type { Pedido } from "../types";
import type { TotalesPedido } from "../lib/calculos";

interface Props {
  pedido: Pedido;
  totales: TotalesPedido;
  /** null cuando el pedido está vacío (botón deshabilitado) */
  linkWhatsApp: string | null;
}

export function ResumenPedido({ pedido, totales, linkWhatsApp }: Props) {
  return (
    <div className="order-checkout-card">
      <h3 className="checkout-title">Resumen de tu Pedido</h3>

      <div className="checkout-details-list">
        {totales.unidades === 0 ? (
          <div className="checkout-empty-msg">
            Tu pedido está vacío. ¡Agregá algún sánguche o bebida arriba!
          </div>
        ) : (
          <>
            {pedido.mila > 0 && (
              <div className="checkout-item-row">
                <span className="checkout-item-name">
                  {pedido.mila}x Sánguche de Milanesa ({pedido.milaVariedad})
                </span>
                <span className="checkout-item-price">
                  ${formatCurrency(totales.mila)} ARS
                </span>
              </div>
            )}
            {pedido.miga > 0 && (
              <div className="checkout-item-row">
                <span className="checkout-item-name">
                  {pedido.miga}x Sánguche de Miga
                </span>
                <span className="checkout-item-price">
                  ${formatCurrency(totales.miga)} ARS
                </span>
              </div>
            )}
            {pedido.coca > 0 && (
              <div className="checkout-item-row">
                <span className="checkout-item-name">
                  {pedido.coca}x Coca-Cola Chica
                </span>
                <span className="checkout-item-price">
                  ${formatCurrency(totales.coca)} ARS
                </span>
              </div>
            )}
          </>
        )}
      </div>

      <div className="checkout-total-row">
        <span className="checkout-total-label">Total a abonar:</span>
        <span className="checkout-total-val">
          ${formatCurrency(totales.total)}{" "}
          <span className="currency-label">ARS</span>
        </span>
      </div>

      {/* El id se mantiene porque el CSS lo usa para el estado disabled */}
      {linkWhatsApp ? (
        <a
          id="whatsapp-checkout-btn"
          href={linkWhatsApp}
          target="_blank"
          rel="noopener"
          className="btn btn-whatsapp-calc"
        >
          <WhatsAppIcon className="btn-icon" />
          Pedir Pedido (${formatCurrency(totales.total)} ARS) por WhatsApp
        </a>
      ) : (
        <a id="whatsapp-checkout-btn" className="btn btn-whatsapp-calc disabled">
          <WhatsAppIcon className="btn-icon" />
          Agregá productos para pedir
        </a>
      )}

      <div className="delivery-notice">
        <span className="delivery-icon">📍</span>
        <p className="delivery-text">
          Entrega inmediata en el patio del instituto o coordinamos por la zona.
        </p>
      </div>
    </div>
  );
}
