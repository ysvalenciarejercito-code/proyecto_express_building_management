import { z } from 'zod';

export const createUnitSchema = z.object({
  number: z.string().min(1, 'El número de unidad es requerido'),
  floor: z.number().int('El piso debe ser un número entero'),
  type: z.enum(['apartment', 'parking', 'storage']).default('apartment'),
  area: z.number().positive('El área debe ser mayor a 0'),
  owner: z.string().min(1, 'Debes indicar el ID del propietario'),
  active: z.boolean().default(true),
});

export const updateUnitSchema = createUnitSchema.partial();

export type CreateUnitDto = z.infer<typeof createUnitSchema>;
export type UpdateUnitDto = z.infer<typeof updateUnitSchema>;
