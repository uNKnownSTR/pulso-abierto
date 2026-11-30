
/* Tipos compartidos */

// Criptomonedas admitidas
export type IdCriptomoneda =
  | 'bitcoin'
  | 'ethereum'
  | 'solana';

// Estructura de una criptomoneda
export type Criptomoneda = {
  id: IdCriptomoneda;
  nombre: string;
  simbolo: string;
  precio: number;
};

// Estados de la consulta
export type EstadoConsulta =
  | 'inicial'
  | 'carga'
  | 'resultado'
  | 'vacio'
  | 'error';

// Opciones del selector de búsqueda
export type CampoBusqueda =
  | 'ambos'
  | 'nombre'
  | 'simbolo';
