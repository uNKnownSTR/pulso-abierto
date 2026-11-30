import { CRIPTOMONEDAS } from '../data/criptomonedas';

import type {
  Criptomoneda,
} from '../types/criptomonedas';

// Dirección de la API de CoinGecko
const API_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';

// Comprobar si un valor es un objeto
function esObjeto(
  valor: unknown,
): valor is Record<string, unknown> {
  return (
    typeof valor === 'object' &&
    valor !== null &&
    !Array.isArray(valor)
  );
}

// Validar y transformar la respuesta externa
function interpretarRespuesta(
  datos: unknown,
): Criptomoneda[] {
  // La respuesta debe ser un objeto JSON
  if (!esObjeto(datos)) {
    throw new Error(
      'La API devolvió una estructura de datos incorrecta.',
    );
  }

  // Respuesta exitosa, pero sin resultados
  if (Object.keys(datos).length === 0) {
    return [];
  }

  // Convertir la respuesta al modelo de Pulso Abierto
  return CRIPTOMONEDAS.map((moneda) => {
    const registro = datos[moneda.id];

    if (!esObjeto(registro)) {
      throw new Error(
        `La respuesta no contiene datos válidos de ${moneda.nombre}.`,
      );
    }

    const precio = registro.usd;

    // Comprobar que el precio sea numérico y válido
    if (
      typeof precio !== 'number' ||
      !Number.isFinite(precio) ||
      precio < 0
    ) {
      throw new Error(
        `El precio recibido para ${moneda.nombre} no es válido.`,
      );
    }

    // Devolver la estructura interna de la aplicación
    return {
      id: moneda.id,
      nombre: moneda.nombre,
      simbolo: moneda.simbolo,
      precio,
    };
  });
}

// Guardar temporalmente una solicitud en curso
let solicitudPendiente: Promise<Criptomoneda[]> | null = null;

// Función pública para consultar CoinGecko
export function obtenerCriptomonedas(): Promise<Criptomoneda[]> {
  // Evitar solicitudes HTTP duplicadas mientras una sigue activa
  if (solicitudPendiente) {
    return solicitudPendiente;
  }

  const nuevaSolicitud = (async (): Promise<Criptomoneda[]> => {
    // Realizar la solicitud HTTP
    const response = await fetch(API_URL);

    // Comprobar si la respuesta HTTP fue exitosa
    if (!response.ok) {
      throw new Error(
        `No se pudieron obtener los precios. Código HTTP: ${response.status}.`,
      );
    }

    // Procesar el JSON como información externa
    const datos: unknown = await response.json();

    // Devolver datos validados y transformados
    return interpretarRespuesta(datos);
  })();

  // Compartir la solicitud mientras esté pendiente
  solicitudPendiente = nuevaSolicitud;

  // Liberar la referencia tanto en éxito como en error
  void nuevaSolicitud.then(
    () => {
      if (solicitudPendiente === nuevaSolicitud) {
        solicitudPendiente = null;
      }
    },
    () => {
      if (solicitudPendiente === nuevaSolicitud) {
        solicitudPendiente = null;
      }
    },
  );

  return nuevaSolicitud;
}
