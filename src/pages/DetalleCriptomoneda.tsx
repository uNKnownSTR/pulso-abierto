import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useFavoritosStore } from '../stores/favoritosStore';
import BotonFavorito from '../components/BotonFavorito';

// Datos de identificación
import {
  CRIPTOMONEDAS,
  esIdCriptomoneda,
} from '../data/criptomonedas';

// Servicio de CoinGecko
import {
  obtenerCriptomonedas,
} from '../services/criptomonedasService';

// Función compartida de formato monetario
import {
  formatearPrecioUSD,
} from '../utils/formatearPrecio';

// Tipos compartidos
import type {
  Criptomoneda,
} from '../types/criptomonedas';

type DetalleCriptomonedaProps = {
  precios: Criptomoneda[];
};

type EstadoDetalle =
  | 'carga'
  | 'resultado'
  | 'vacio'
  | 'error';

type ResultadoDetalle = {
  id: string;
  estado: EstadoDetalle;
  moneda: Criptomoneda | null;
};

function DetalleCriptomoneda({
  precios,
}: DetalleCriptomonedaProps) {
  // Identificador obtenido desde la URL
  const { id } = useParams<{ id: string }>();

  // Consultar si esta criptomoneda está en favoritos
  const esFavorita = useFavoritosStore(
    (estado) =>
      estado.favoritos.some(
        (favoritoId) => favoritoId === id,
      ),
  );

  // Obtener la acción para modificar favoritos
  const alternarFavorito = useFavoritosStore(
    (estado) => estado.alternarFavorito,
  );

  const informacion = CRIPTOMONEDAS.find(
    (moneda) => moneda.id === id,
  );

  // Reutilizar el precio si ya está disponible
  const precioExistente = precios.find(
    (moneda) => moneda.id === id,
  );

  // Resultado de la consulta de detalle
  const [resultado, setResultado] =
    useState<ResultadoDetalle | null>(null);

  // Contador para permitir reintentos
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    if (!esIdCriptomoneda(id) || precioExistente) {
      return;
    }

    const idConsultado = id;
    let vigente = true;

    async function cargarDetalle(): Promise<void> {
      try {
        const criptomonedas = await obtenerCriptomonedas();

        if (!vigente) {
          return;
        }

        const encontrada = criptomonedas.find(
          (moneda) => moneda.id === idConsultado,
        );

        if (!encontrada) {
          setResultado({
            id: idConsultado,
            estado: 'vacio',
            moneda: null,
          });

          return;
        }

        setResultado({
          id: idConsultado,
          estado: 'resultado',
          moneda: encontrada,
        });
      } catch (error: unknown) {
        if (!vigente) {
          return;
        }

        console.error(
          'Error al cargar el detalle:',
          error,
        );

        setResultado({
          id: idConsultado,
          estado: 'error',
          moneda: null,
        });
      }
    }

    void cargarDetalle();

    // Evitar actualizaciones de consultas anteriores
    return () => {
      vigente = false;
    };
  }, [id, precioExistente, intento]);

  const resultadoActual =
    resultado?.id === id ? resultado : null;

  const moneda =
    precioExistente ??
    resultadoActual?.moneda ??
    null;

  const estadoVisible =
    resultadoActual?.estado ?? 'carga';

  // Identificador desconocido
  if (!esIdCriptomoneda(id)) {
    return (
      <section
        className="pagina-detalle"
        aria-labelledby="titulo-detalle"
      >
        <h2 id="titulo-detalle">
          Criptomoneda no encontrada
        </h2>

        <p>
          El identificador solicitado no corresponde
          a Bitcoin, Ethereum ni Solana.
        </p>

        <Link to="/">
          Volver a la consulta
        </Link>
      </section>
    );
  }

  return (
    <section
      className="pagina-detalle"
      aria-labelledby="titulo-detalle"
    >
      <h2 id="titulo-detalle">
        Detalle de {informacion?.nombre}
      </h2>

      <p>
        Identificador: <code>{id}</code>
      </p>

      {/* Precio de la criptomoneda */}
      {moneda && (
        <article
          className="tarjeta-cripto"
          data-marcada={esFavorita}
        >
          <h3>{moneda.nombre}</h3>

          <p>
            Símbolo: {moneda.simbolo}
          </p>

          <p className="precio">
            {formatearPrecioUSD(moneda.precio)}
          </p>

          <p>
            Precio expresado en dólares
            estadounidenses (USD).
          </p>

          <BotonFavorito
            id={moneda.id}
            nombre={moneda.nombre}
            esFavorita={esFavorita}
            onAlternar={alternarFavorito}
          />
        </article>
      )}

      {/* Estado de carga */}
      {!moneda && estadoVisible === 'carga' && (
        <p role="status" aria-live="polite">
          Consultando el precio de {informacion?.nombre}...
        </p>
      )}

      {/* Estado vacío */}
      {!moneda && estadoVisible === 'vacio' && (
        <p role="status">
          No hay información disponible
          para esta criptomoneda.
        </p>
      )}

      {/* Error y reintento */}
      {!moneda && estadoVisible === 'error' && (
        <div>
          <p role="alert">
            No fue posible obtener el precio.
            Comprueba tu conexión y vuelve a intentarlo.
          </p>

          <button
            type="button"
            className="btn-reintentar-detalle"
            onClick={() => {
              setResultado({
                id,
                estado: 'carga',
                moneda: null,
              });

              setIntento((anterior) => anterior + 1);
            }}
          >
            Reintentar consulta
          </button>
        </div>
      )}

      {/* Regresar a la página principal */}
      <p>
        <Link to="/">
          Volver a la consulta
        </Link>
      </p>
    </section>
  );
}

export default DetalleCriptomoneda;
