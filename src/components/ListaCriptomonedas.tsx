import TarjetaCripto from './TarjetaCripto';

import type {
  Criptomoneda,
} from '../types/criptomonedas';

type ListaCriptomonedasProps = {
  criptomonedas: Criptomoneda[];
};

function ListaCriptomonedas({
  criptomonedas,
}: ListaCriptomonedasProps) {
  return (
    <>
      {criptomonedas.map((criptomoneda) => (
        <TarjetaCripto
          key={criptomoneda.id}
          criptomoneda={criptomoneda}
        />
      ))}
    </>
  );
}

export default ListaCriptomonedas;
