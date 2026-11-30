import { Link } from 'react-router';

import BotonFavorito from './BotonFavorito';

import { useFavoritosStore } from '../stores/favoritosStore';
import { formatearPrecioUSD } from '../utils/formatearPrecio';

import type {
  Criptomoneda,
} from '../types/criptomonedas';

type TarjetaCriptoProps = {
  criptomoneda: Criptomoneda;
};

function TarjetaCripto({
  criptomoneda,
}: TarjetaCriptoProps) {
  // Consultar solo si esta criptomoneda es favorita
  const esFavorita = useFavoritosStore(
    (estado) =>
      estado.favoritos.includes(criptomoneda.id),
  );

  // Obtener la acción necesaria
  const alternarFavorito = useFavoritosStore(
    (estado) => estado.alternarFavorito,
  );

  return (
    <article
      className="tarjeta-cripto"
      data-marcada={esFavorita}
    >
      <h3>{criptomoneda.nombre}</h3>

      <p>
        Símbolo: {criptomoneda.simbolo}
      </p>

      <p className="precio">
        {formatearPrecioUSD(criptomoneda.precio)}
      </p>

      <p>Precio expresado en USD</p>

      {/* Navegación hacia el detalle */}
      <Link
        className="enlace-detalle"
        to={`/criptomonedas/${criptomoneda.id}`}
      >
        Ver detalle de {criptomoneda.nombre}
      </Link>

      {/* Acción global de favoritos */}
      
      <BotonFavorito
        id={criptomoneda.id}
        nombre={criptomoneda.nombre}
        esFavorita={esFavorita}
        onAlternar={alternarFavorito}
      />
    </article>
  );
}

export default TarjetaCripto;
