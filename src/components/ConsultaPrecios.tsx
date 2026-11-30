import type { FormEvent } from 'react';

import type { CampoBusqueda } from '../types/criptomonedas';
import type { ErroresConsulta } from '../validation/consultaSchema';

type ConsultaPreciosProps = {
  cargando: boolean;
  busqueda: string;
  campoBusqueda: CampoBusqueda;
  errores: ErroresConsulta;
  onCambiarBusqueda: (valor: string) => void;
  onCambiarCampoBusqueda: (valor: CampoBusqueda) => void;
  onConsultar: () => void;
};

function ConsultaPrecios({
  cargando,
  busqueda,
  campoBusqueda,
  errores,
  onCambiarBusqueda,
  onCambiarCampoBusqueda,
  onConsultar,
}: ConsultaPreciosProps) {
  // Enviar el formulario sin recargar la página
  function manejarEnvio(
    evento: FormEvent<HTMLFormElement>,
  ): void {
    evento.preventDefault();

    if (!cargando) {
      onConsultar();
    }
  }

  return (
    <section aria-labelledby="titulo-consulta">
      <h2 id="titulo-consulta">
        Consultar criptomonedas
      </h2>

      <form
        id="form-consulta"
        onSubmit={manejarEnvio}
        noValidate
      >
        <p id="descripcion-consulta">
          Introduce una búsqueda y selecciona
          cómo deseas filtrar las criptomonedas.
        </p>

        {/* Campo de texto */}
        <div className="campo-busqueda">
          <label htmlFor="buscar-criptomoneda">
            Buscar criptomoneda
          </label>

          <input
            id="buscar-criptomoneda"
            name="busqueda"
            type="search"
            placeholder="Bitcoin, Ethereum, BTC..."
            value={busqueda}
            onChange={(evento) =>
              onCambiarBusqueda(evento.target.value)
            }
            aria-invalid={Boolean(errores.busqueda)}
            aria-describedby={
              errores.busqueda
                ? 'ayuda-busqueda error-busqueda'
                : 'ayuda-busqueda'
            }
            autoComplete="off"
          />

          <p
            id="ayuda-busqueda"
            className="ayuda-campo"
          >
            Escribe al menos 2 caracteres.
          </p>

          {errores.busqueda && (
            <p
              id="error-busqueda"
              className="error-campo"
              role="alert"
            >
              {errores.busqueda}
            </p>
          )}
        </div>

        {/* Control de selección */}
        <div className="campo-seleccion">
          <label htmlFor="campo-busqueda">
            Buscar por
          </label>

          <select
            id="campo-busqueda"
            name="campoBusqueda"
            value={campoBusqueda}
            aria-invalid={Boolean(errores.campoBusqueda)}
            aria-describedby={
              errores.campoBusqueda
                ? 'error-campo-busqueda'
                : undefined
            }
            onChange={(evento) => {
              const valor = evento.currentTarget.value;

              if (
                valor === 'ambos' ||
                valor === 'nombre' ||
                valor === 'simbolo'
              ) {
                onCambiarCampoBusqueda(valor);
              }
            }}
          >
            <option value="ambos">
              Nombre o símbolo
            </option>

            <option value="nombre">
              Solo nombre
            </option>

            <option value="simbolo">
              Solo símbolo
            </option>
          </select>

          {errores.campoBusqueda && (
            <p
              id="error-campo-busqueda"
              className="error-campo"
              role="alert"
            >
              {errores.campoBusqueda}
            </p>
          )}
        </div>

        {/* Enviar la consulta */}
        <button
          type="submit"
          id="btn-consultar"
          aria-describedby="descripcion-consulta"
          disabled={cargando}
        >
          {cargando
            ? 'Consultando...'
            : 'Consultar precios'}
        </button>
      </form>
    </section>
  );
}

export default ConsultaPrecios;
