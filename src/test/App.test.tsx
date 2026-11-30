import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  act,
  render,
  screen,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';

import App from '../App';

import {
  useFavoritosStore,
} from '../stores/favoritosStore';

import {
  obtenerCriptomonedas,
} from '../services/criptomonedasService';

import type {
  Criptomoneda,
} from '../types/criptomonedas';

// Reemplazar el servicio HTTP por una función simulada
vi.mock('../services/criptomonedasService', () => ({
  obtenerCriptomonedas: vi.fn(),
}));

// Datos controlados para las pruebas
const preciosSimulados: Criptomoneda[] = [
  {
    id: 'bitcoin',
    nombre: 'Bitcoin',
    simbolo: 'BTC',
    precio: 76000,
  },
  {
    id: 'ethereum',
    nombre: 'Ethereum',
    simbolo: 'ETH',
    precio: 2500,
  },
  {
    id: 'solana',
    nombre: 'Solana',
    simbolo: 'SOL',
    precio: 150,
  },
];

// Representar la aplicación con un router de pruebas
function iniciarAplicacion(): void {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>,
  );
}

// Simular el envío del formulario con datos válidos
async function enviarConsulta() {
  const usuario = userEvent.setup();

  await usuario.type(
    screen.getByRole('searchbox', {
      name: /buscar criptomoneda/i,
    }),
    'BTC',
  );

  await usuario.click(
    screen.getByRole('button', {
      name: 'Consultar precios',
    }),
  );

  return usuario;
}

// Evitar que una prueba herede favoritos o mocks anteriores
beforeEach(() => {
  vi.mocked(obtenerCriptomonedas).mockReset();

  localStorage.clear();

  useFavoritosStore.setState({
    favoritos: [],
  });
});

describe('Pulso Abierto — Interfaz', () => {
  // Favoritos
  it('permite marcar y desmarcar favoritos entre listado y detalle', async () => {
    vi.mocked(obtenerCriptomonedas)
      .mockResolvedValue(preciosSimulados);

    iniciarAplicacion();

    const usuario = await enviarConsulta();

    const agregar = await screen.findByRole('button', {
      name: 'Añadir Bitcoin a favoritos',
    });

    await usuario.click(agregar);

    expect(
      screen.getByRole('button', {
        name: 'Quitar Bitcoin de favoritos',
      }),
    ).toHaveAttribute('aria-pressed', 'true');

    expect(
      screen.getByText('Favoritos seleccionados: 1'),
    ).toBeInTheDocument();

    // Navegar al detalle
    await usuario.click(
      screen.getByRole('link', {
        name: 'Ver detalle de Bitcoin',
      }),
    );

    const quitar = screen.getByRole('button', {
      name: 'Quitar Bitcoin de favoritos',
    });

    expect(quitar).toBeInTheDocument();

    // Desmarcar desde el detalle
    await usuario.click(quitar);

    expect(
      screen.getByText('Favoritos seleccionados: 0'),
    ).toBeInTheDocument();

    // Regresar al listado
    await usuario.click(
      screen.getByRole('link', {
        name: 'Volver a la consulta',
      }),
    );

    expect(
      screen.getByRole('button', {
        name: 'Añadir Bitcoin a favoritos',
      }),
    ).toHaveAttribute('aria-pressed', 'false');
  });

  // Carga seguida de resultado exitoso
  it('muestra carga y después los resultados', async () => {
    // Promesa controlada para mantener la carga activa
    let completarConsulta:
      (valor: Criptomoneda[]) => void = () => {};

    const solicitud = new Promise<Criptomoneda[]>(
      (resolve) => {
        completarConsulta = resolve;
      },
    );

    vi.mocked(obtenerCriptomonedas)
      .mockReturnValue(solicitud);

    iniciarAplicacion();

    await enviarConsulta();

    expect(
      screen.getByText(
        /consultando precios, por favor espera/i,
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', {
        name: 'Consultando...',
      }),
    ).toBeDisabled();

    // Completar la respuesta simulada
    await act(async () => {
      completarConsulta(preciosSimulados);
    });

    expect(
      await screen.findByRole('heading', {
        name: 'Bitcoin',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', {
        name: 'Consultar precios',
      }),
    ).toBeEnabled();

    expect(obtenerCriptomonedas)
      .toHaveBeenCalledTimes(1);
  });

  // Respuesta sin datos
  it('muestra un mensaje cuando no hay resultados', async () => {
    vi.mocked(obtenerCriptomonedas)
      .mockResolvedValue([]);

    iniciarAplicacion();

    await enviarConsulta();

    expect(
      await screen.findByText(
        'No se encontraron resultados para mostrar.',
      ),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('heading', {
        name: 'Bitcoin',
      }),
    ).not.toBeInTheDocument();
  });

  // Error y recuperación
  it('muestra un error y permite reintentar la consulta', async () => {
    vi.mocked(obtenerCriptomonedas)
      .mockRejectedValueOnce(new Error('Fallo de red'))
      .mockResolvedValueOnce(preciosSimulados);

    iniciarAplicacion();

    const usuario = await enviarConsulta();

    expect(
      await screen.findByRole('alert'),
    ).toHaveTextContent(
      /no fue posible obtener los precios/i,
    );

    const reintentar = screen.getByRole('button', {
      name: 'Reintentar consulta',
    });

    await usuario.click(reintentar);

    expect(
      await screen.findByRole('heading', {
        name: 'Bitcoin',
      }),
    ).toBeInTheDocument();

    expect(obtenerCriptomonedas)
      .toHaveBeenCalledTimes(2);
  });

  it('explica un error de red y permite recuperar la consulta', async () => {
    // Primera consulta: falla la conexión
    vi.mocked(obtenerCriptomonedas)
      .mockRejectedValueOnce(
        new TypeError('Failed to fetch'),
      )
      .mockResolvedValueOnce(preciosSimulados);

    iniciarAplicacion();

    const usuario = await enviarConsulta();

    // Comprobar el mensaje específico de red
    const alerta = await screen.findByRole('alert');

    expect(alerta).toHaveTextContent(
      /problema de red o un bloqueo/i,
    );

    // Reintentar la operación
    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar consulta',
      }),
    );

    // Comprobar la recuperación
    expect(
      await screen.findByRole('heading', {
        name: 'Bitcoin',
      }),
    ).toBeInTheDocument();

    expect(obtenerCriptomonedas).toHaveBeenCalledTimes(2);
  });
});
