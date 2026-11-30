/* Utilidad para formatear precios en USD */

const formateadorUSD = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// Convierte un número a su representación monetaria
export function formatearPrecioUSD(precio: number): string {
  return formateadorUSD.format(precio);
}
