import { z } from 'zod';

export const createMaintenanceSchema = z.object({
  unit: z.string().optional(), // omitir si es mantenimiento de área común
  title: z.string().min(2, 'El título debe tener al menos 2 caracteres'),
  description: z.string().optional(),
  cost: z.number().min(0, 'El costo no puede ser negativo').optional(),
  status: z.enum(['pending', 'in_progress', 'completed', 'cancelled']).default('pending'),
  scheduledDate: z.coerce.date().optional(),
  completedDate: z.coerce.date().optional(),
});

export const updateMaintenanceSchema = createMaintenanceSchema.partial();

export type CreateMaintenanceDto = z.infer<typeof createMaintenanceSchema>;
export type UpdateMaintenanceDto = z.infer<typeof updateMaintenanceSchema>;
