import { useFavoritosStore } from '../stores/favoritosStore';

function ContadorFavoritos() {
  // Dato derivado: cantidad de favoritos
  const cantidadFavoritos = useFavoritosStore(
    (estado) => estado.favoritos.length,
  );

  return (
    <p
      className="contador-favoritos"
      aria-live="polite"
    >
      Favoritos seleccionados: {cantidadFavoritos}
    </p>
  );
}

export default ContadorFavoritos;
