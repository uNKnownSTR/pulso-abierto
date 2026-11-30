import { create } from 'zustand';

import {
  createJSONStorage,
  persist,
} from 'zustand/middleware';

import type {
  IdCriptomoneda,
} from '../types/criptomonedas';

// Estructura del store
type FavoritosStore = {
  favoritos: IdCriptomoneda[];
  alternarFavorito: (id: IdCriptomoneda) => void;
};

// Store global con persistencia
export const useFavoritosStore = create<FavoritosStore>()(
  persist(
    (set) => ({
      // Estado inicial
      favoritos: [],

      // Agregar o quitar un favorito
      alternarFavorito: (id) =>
        set((estado) => ({
          favoritos: estado.favoritos.includes(id)
            ? estado.favoritos.filter(
                (favoritoId) => favoritoId !== id,
              )
            : [...estado.favoritos, id],
        })),
    }),
    {
      // Identificador utilizado en localStorage
      name: 'pulso-abierto-favoritos',

      // Almacenar información en el navegador
      storage: createJSONStorage(() => localStorage),

      // Guardar únicamente los identificadores favoritos
      partialize: (estado) => ({
        favoritos: estado.favoritos,
      }),
    },
  ),
);
