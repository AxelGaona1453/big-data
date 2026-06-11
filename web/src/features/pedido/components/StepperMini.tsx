"use client";

import { MinusIcon, PlusIcon } from "@/shared/ui/icons";
import { CANTIDAD_MAXIMA } from "../types";

interface Props {
  valor: number;
  /** Para los aria-labels: "Restar Milanesa", "Sumar Coca", etc. */
  nombreProducto: string;
  onRestar: () => void;
  onSumar: () => void;
}

export function StepperMini({ valor, nombreProducto, onRestar, onSumar }: Props) {
  return (
    <div className="stepper-mini">
      <button
        type="button"
        className="stepper-mini-btn"
        onClick={onRestar}
        disabled={valor <= 0}
        aria-label={`Restar ${nombreProducto}`}
      >
        <MinusIcon />
      </button>
      <span className="stepper-mini-val">{valor}</span>
      <button
        type="button"
        className="stepper-mini-btn"
        onClick={onSumar}
        disabled={valor >= CANTIDAD_MAXIMA}
        aria-label={`Sumar ${nombreProducto}`}
      >
        <PlusIcon />
      </button>
    </div>
  );
}
