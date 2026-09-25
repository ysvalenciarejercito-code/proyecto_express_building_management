import { z } from 'zod';

export const createFeeSchema = z.object({
  unit: z.string().min(1, 'Debes indicar el ID de la unidad'),
  period: z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'El periodo debe tener formato YYYY-MM'),
  amount: z.number().positive('El monto debe ser mayor a 0'),
  status: z.enum(['pending', 'paid', 'overdue']).default('pending'),
  dueDate: z.coerce.date({ required_error: 'La fecha de vencimiento es requerida' }),
  paidAt: z.coerce.date().optional(),
});

export const updateFeeSchema = createFeeSchema.partial();

export type CreateFeeDto = z.infer<typeof createFeeSchema>;
export type UpdateFeeDto = z.infer<typeof updateFeeSchema>;
