import type {
  IdCriptomoneda,
} from '../types/criptomonedas';

type BotonFavoritoProps = {
  id: IdCriptomoneda;
  nombre: string;
  esFavorita: boolean;
  onAlternar: (id: IdCriptomoneda) => void;
};

function BotonFavorito({
  id,
  nombre,
  esFavorita,
  onAlternar,
}: BotonFavoritoProps) {
  return (
    <button
      type="button"
      className="btn-marcar"
      aria-pressed={esFavorita}
      onClick={() => onAlternar(id)}
    >
      {esFavorita
        ? `Quitar ${nombre} de favoritos`
        : `Añadir ${nombre} a favoritos`}
    </button>
  );
}

export default BotonFavorito;