import { z } from 'zod';

// ============================================
// SCHEMA: Unit (Unidad del edificio)
// ============================================
// Zod valida y sanitiza (previene XSS al rechazar HTML en strings).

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
    active: z.boolean().default(true),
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

export type CreateUnitDto = z.infer<typeof createUnitSchema>['body'];
export type UpdateUnitDto = z.infer<typeof updateUnitSchema>['body'];
