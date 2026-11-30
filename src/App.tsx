import ContadorFavoritos from './components/ContadorFavoritos';
import { useRef, useState } from 'react';
import { Link, Route, Routes } from 'react-router';

// Páginas
import PaginaConsulta from './pages/PaginaConsulta';
import DetalleCriptomoneda from './pages/DetalleCriptomoneda';
import PaginaNoEncontrada from './pages/PaginaNoEncontrada';

// Servicio de CoinGecko
import { obtenerCriptomonedas } from './services/criptomonedasService';

// Validación del formulario
import { consultaSchema } from './validation/consultaSchema';
import type { ErroresConsulta } from './validation/consultaSchema';

// Tipos compartidos
import type {
  CampoBusqueda,
  Criptomoneda,
  EstadoConsulta,
} from './types/criptomonedas';

// Simulación del estado vacío
const SIMULAR_VACIO = false;

function App() {
  // Estado de la consulta principal
  const [estado, setEstado] =
    useState<EstadoConsulta>('inicial');

  // Precios recibidos
  const [precios, setPrecios] =
    useState<Criptomoneda[]>([]);

  // Mensaje de error de la operación
  const [mensajeError, setMensajeError] = useState('');

  // Formulario controlado
  const [busqueda, setBusqueda] = useState('');

  const [campoBusqueda, setCampoBusqueda] =
    useState<CampoBusqueda>('ambos');

  // Errores de validación Zod
  const [errores, setErrores] =
    useState<ErroresConsulta>({});

  // Marcas temporales

  // Evitar consultas simultáneas del formulario
  const consultando = useRef(false);

  // Actualizar el campo de búsqueda
  function cambiarBusqueda(valor: string): void {
    setBusqueda(valor);

    setErrores((anteriores) => ({
      ...anteriores,
      busqueda: undefined,
    }));
  }

  // Actualizar el selector
  function cambiarCampoBusqueda(
    valor: CampoBusqueda,
  ): void {
    setCampoBusqueda(valor);

    setErrores((anteriores) => ({
      ...anteriores,
      campoBusqueda: undefined,
    }));
  }

  // Marcar o desmarcar una criptomoneda

  // Coordinar la consulta desde React
  async function consultarPrecios(): Promise<void> {
    if (consultando.current) {
      return;
    }

    consultando.current = true;

    setEstado('carga');
    setPrecios([]);
    setMensajeError('');

    try {
      // Obtener los datos mediante el servicio
      const resultado = await obtenerCriptomonedas();

      // Simulación controlada de ausencia de datos
      const preciosFinales = SIMULAR_VACIO
        ? []
        : resultado;

      setPrecios(preciosFinales);

      if (preciosFinales.length === 0) {
        setEstado('vacio');
      } else {
        setEstado('resultado');
      }

    } catch (error: unknown) {
      // Registrar el error para facilitar el diagnóstico
      console.error('Error al consultar CoinGecko:', error);

      let detalleError: string;

      // Problemas de red o bloqueo de la solicitud
      if (error instanceof TypeError) {
        detalleError =
          'La solicitud no pudo completarse por un problema de red o un bloqueo. Revisa tu conexión.';
      }

      // Errores conocidos, incluidos los HTTP del servicio
      else if (error instanceof Error) {
       detalleError = error.message;
     }

      // Errores no identificados
      else {
        detalleError =
          'Ocurrió un problema inesperado durante la consulta.';
      }

      // Mostrar un mensaje comprensible
      setMensajeError(
        `No fue posible obtener los precios. ${detalleError} Puedes reintentar la consulta.`,
      );

      setEstado('error');
    } finally {
      consultando.current = false;
    }
  }

  // Validar el formulario antes de consultar
  function validarYConsultar(): void {
    if (consultando.current) {
      return;
    }

    const resultado = consultaSchema.safeParse({
      busqueda,
      campoBusqueda,
    });

    // Detener la operación si los datos son inválidos
    if (!resultado.success) {
      const errorBusqueda = resultado.error.issues.find(
        (problema) => problema.path[0] === 'busqueda',
      );

      const errorSelector = resultado.error.issues.find(
        (problema) => problema.path[0] === 'campoBusqueda',
      );

      setErrores({
        busqueda: errorBusqueda?.message,
        campoBusqueda: errorSelector
          ? 'Selecciona una opción de búsqueda válida.'
          : undefined,
      });

      return;
    }

    // Datos válidos
    setErrores({});
    setBusqueda(resultado.data.busqueda);

    // La operación se inicia desde el evento del formulario
    void consultarPrecios();
  }

  return (
    <>
      {/* Encabezado compartido */}
      <header>
        <h1>Pulso Abierto</h1>

        <p>
          Consulta los precios de Bitcoin, Ethereum y Solana
          en dólares estadounidenses (USD).
        </p>

        <nav
          className="navegacion-principal"
          aria-label="Navegación principal"
        >
          <Link to="/">
            Consulta y resultados
          </Link>
        </nav>

        <ContadorFavoritos />
      </header>

      {/* Rutas de la aplicación */}
      <main id="contenido-principal">
        <Routes>
          <Route
            path="/"
            element={
              <PaginaConsulta
                estado={estado}
                precios={precios}
                mensajeError={mensajeError}
                busqueda={busqueda}
                campoBusqueda={campoBusqueda}
                errores={errores}
                onCambiarBusqueda={cambiarBusqueda}
                onCambiarCampoBusqueda={cambiarCampoBusqueda}
                onConsultar={validarYConsultar}
              />
            }
          />

          <Route
            path="/criptomonedas/:id"
            element={
              <DetalleCriptomoneda
                precios={precios}
              />
            }
          />

          <Route
            path="*"
            element={<PaginaNoEncontrada />}
          />
        </Routes>
      </main>

      {/* Pie de página compartido */}
      <footer>
        <p>
          Pulso Abierto — Datos proporcionados por{' '}
          <a
            href="https://www.coingecko.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CoinGecko
          </a>.
        </p>
      </footer>
    </>
  );
}

export default App;
