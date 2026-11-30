import type { IdCriptomoneda } from '../types/criptomonedas';

// Criptomonedas admitidas por Pulso Abierto
export const CRIPTOMONEDAS: ReadonlyArray<{
  id: IdCriptomoneda;
  nombre: string;
  simbolo: string;
}> = [
  { id: 'bitcoin', nombre: 'Bitcoin', simbolo: 'BTC' },
  { id: 'ethereum', nombre: 'Ethereum', simbolo: 'ETH' },
  { id: 'solana', nombre: 'Solana', simbolo: 'SOL' },
];

// Comprobar si un identificador es válido
export function esIdCriptomoneda(
  valor: string | undefined,
): valor is IdCriptomoneda {
  return CRIPTOMONEDAS.some(
    (moneda) => moneda.id === valor,
  );
}
