import ConsultaPrecios from '../components/ConsultaPrecios';
import MensajeEstado from '../components/MensajeEstado';
import ListaCriptomonedas from '../components/ListaCriptomonedas';

import type {
  CampoBusqueda,
  Criptomoneda,
  EstadoConsulta,
} from '../types/criptomonedas';

import type {
  ErroresConsulta,
} from '../validation/consultaSchema';

// Propiedades de la página
type PaginaConsultaProps = {
  estado: EstadoConsulta;
  precios: Criptomoneda[];
  mensajeError: string;
  busqueda: string;
  campoBusqueda: CampoBusqueda;
  errores: ErroresConsulta;

  onCambiarBusqueda: (valor: string) => void;
  onCambiarCampoBusqueda: (valor: CampoBusqueda) => void;
  onConsultar: () => void;
};

function PaginaConsulta({
  estado,
  precios,
  mensajeError,
  busqueda,
  campoBusqueda,
  errores,
  onCambiarBusqueda,
  onCambiarCampoBusqueda,
  onConsultar,
}: PaginaConsultaProps) {
  // Normalizar la búsqueda
  const termino = busqueda.trim().toLocaleLowerCase('es-CL');

  // Calcular la colección visible
  const criptomonedasVisibles = precios.filter((moneda) => {
    if (termino === '') {
      return true;
    }

    const nombre = moneda.nombre.toLocaleLowerCase('es-CL');
    const simbolo = moneda.simbolo.toLocaleLowerCase('es-CL');

    const coincideNombre = nombre.includes(termino);
    const coincideSimbolo = simbolo.includes(termino);

    if (campoBusqueda === 'nombre') {
      return coincideNombre;
    }

    if (campoBusqueda === 'simbolo') {
      return coincideSimbolo;
    }

    return coincideNombre || coincideSimbolo;
  });

  // Dato derivado
  const cantidadResultados = criptomonedasVisibles.length;

  return (
    <>
      <ConsultaPrecios
        cargando={estado === 'carga'}
        busqueda={busqueda}
        campoBusqueda={campoBusqueda}
        errores={errores}
        onCambiarBusqueda={onCambiarBusqueda}
        onCambiarCampoBusqueda={onCambiarCampoBusqueda}
        onConsultar={onConsultar}
      />

      <MensajeEstado
        estado={estado}
        mensajeError={mensajeError}
        onReintentar={onConsultar}
      />

      <section
        id="resultados"
        aria-labelledby="titulo-resultados"
      >
        <h2 id="titulo-resultados">
          Precios de criptomonedas
        </h2>

        {estado === 'resultado' && (
          <p
            id="resumen-resultados"
            role="status"
            aria-live="polite"
          >
            Mostrando {cantidadResultados} de{' '}
            {precios.length} criptomonedas.
          </p>
        )}

        <div id="lista-resultados">
          {estado === 'inicial' && (
            <p>
              Los resultados aparecerán aquí
              después de realizar la consulta.
            </p>
          )}

          {estado === 'resultado' &&
            cantidadResultados > 0 && (
              <ListaCriptomonedas
                criptomonedas={criptomonedasVisibles}
              />
            )}

          {estado === 'resultado' &&
            cantidadResultados === 0 && (
              <p>
                No hay coincidencias con la búsqueda.
                Prueba con otro texto o cambia
                el criterio de búsqueda.
              </p>
            )}

          {estado === 'vacio' && (
            <p>
              No existen criptomonedas disponibles
              para mostrar.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

export default PaginaConsulta;
