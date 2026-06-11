// Formatear número a miles (ej: 12000 -> 12.000)
export function formatCurrency(numero: number): string {
  return new Intl.NumberFormat("es-AR").format(numero);
}
