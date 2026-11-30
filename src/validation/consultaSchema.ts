import { z } from 'zod';

// Esquema de validación del formulario
export const consultaSchema = z.object({
  busqueda: z
    .string()
    .trim()
    .min(
      2,
      'Debes escribir al menos 2 caracteres para realizar la consulta.',
    ),

  campoBusqueda: z.enum([
    'ambos',
    'nombre',
    'simbolo',
  ]),
});

// Tipo derivado del esquema
export type DatosConsulta = z.infer<typeof consultaSchema>;

// Errores que pueden mostrarse en el formulario
export type ErroresConsulta = Partial<
  Record<keyof DatosConsulta, string>
>;
