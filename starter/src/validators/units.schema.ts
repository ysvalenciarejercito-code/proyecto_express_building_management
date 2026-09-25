import { z } from 'zod';

// ============================================================
// SCHEMAS ZOD — Unit (Unidad del edificio)
// ============================================================

export const createUnitSchema = z.object({
  body: z.object({
    number: z
      .string()
      .min(1, 'El número de unidad es requerido')
      .max(20)
      .regex(/^[^<>]*$/, 'El número no debe contener caracteres HTML'),
    floor: z.number().int('El piso debe ser un número entero'),
    type: z.enum(['apartment', 'parking', 'storage']).default('apartment'),
    area: z.number().positive('El área debe ser mayor a 0'),
  }),
});

export const updateUnitSchema = z.object({
  body: z.object({
    number: z
      .string()
      .min(1)
      .max(20)
      .regex(/^[^<>]*$/)
      .optional(),
    floor: z.number().int().optional(),
    type: z.enum(['apartment', 'parking', 'storage']).optional(),
    area: z.number().positive().optional(),
    active: z.boolean().optional(),
  }),
});

export const unitIdSchema = z.object({
  params: z.object({
    id: z.string().length(24, 'Invalid MongoDB ID'),
  }),
});
