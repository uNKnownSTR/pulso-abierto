import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  obtenerCriptomonedas,
} from '../services/criptomonedasService';

describe('Servicio de CoinGecko', () => {
  // D. Respuesta HTTP exitosa
  it('obtiene y transforma correctamente los precios', async () => {
    // Respuesta JSON simulada de CoinGecko
    const datosSimulados = {
      bitcoin: { usd: 76000 },
      ethereum: { usd: 2500 },
      solana: { usd: 150 },
    };

    // Simular fetch con una respuesta correcta
    const fetchSimulado = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => datosSimulados,
    } as Response);

    vi.stubGlobal('fetch', fetchSimulado);

    // Ejecutar la función real del servicio
    const resultado = await obtenerCriptomonedas();

    // Comprobar que se realizó una solicitud
    expect(fetchSimulado).toHaveBeenCalledTimes(1);

    expect(fetchSimulado).toHaveBeenCalledWith(
      expect.stringContaining(
        'ids=bitcoin,ethereum,solana',
      ),
    );

    // Comprobar la transformación de los datos
    expect(resultado).toEqual([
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
    ]);
  });

  // D. Respuesta HTTP no exitosa
  it('lanza un error cuando response.ok es false', async () => {
    // Simular una respuesta HTTP 503
    const fetchSimulado = vi.fn().mockResolvedValue({
      ok: false,
      status: 503,
    } as Response);

    vi.stubGlobal('fetch', fetchSimulado);

    // El servicio debe rechazar la operación
    await expect(
      obtenerCriptomonedas(),
    ).rejects.toThrow(/503/);

    expect(fetchSimulado).toHaveBeenCalledTimes(1);
  });
});
