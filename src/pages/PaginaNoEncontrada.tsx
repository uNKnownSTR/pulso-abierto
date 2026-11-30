import { Link } from 'react-router';

function PaginaNoEncontrada() {
  return (
    <section
      className="pagina-no-encontrada"
      aria-labelledby="titulo-no-encontrada"
    >
      <h2 id="titulo-no-encontrada">
        Página no encontrada
      </h2>

      <p>
        La dirección solicitada no existe
        dentro de Pulso Abierto.
      </p>

      <p>
        Comprueba la dirección o regresa
        a la página principal.
      </p>

      <Link to="/">
        Volver a la consulta
      </Link>
    </section>
  );
}

export default PaginaNoEncontrada;
