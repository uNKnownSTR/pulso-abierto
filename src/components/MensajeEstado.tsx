import type { EstadoConsulta } from '../types/criptomonedas';

// Propiedades del componente
type MensajeEstadoProps = {
  estado: EstadoConsulta;
  mensajeError: string;
  onReintentar: () => void;
};

function MensajeEstado({
  estado,
  mensajeError,
  onReintentar,
}: MensajeEstadoProps) {
  // Mensajes correspondientes a los estados
  const mensajes: Record<EstadoConsulta, string> = {
    inicial:
      'Presiona "Consultar precios" para obtener la información.',

    carga:
      'Consultando precios, por favor espera...',

    resultado:
      'Consulta completada. Se muestran los precios de Bitcoin, Ethereum y Solana.',

    vacio:
      'No se encontraron resultados para mostrar.',

    error: mensajeError,
  };

  return (
    <section aria-labelledby="titulo-estado">
      <h2 id="titulo-estado">
        Estado de la consulta
      </h2>

      <p
        id="estado-consulta"
        data-estado={estado}
        role={estado === 'error' ? 'alert' : 'status'}
        aria-live={
          estado === 'error' ? 'assertive' : 'polite'
        }
      >
        {mensajes[estado]}
      </p>

      {estado === 'error' && (
        <button
          type="button"
          id="btn-reintentar"
          onClick={onReintentar}
        >
          Reintentar consulta
        </button>
      )}
    </section>
  );
}

export default MensajeEstado;
