import { z } from 'zod';

export const createOwnerSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(7, 'El teléfono debe tener al menos 7 dígitos'),
  documentId: z.string().min(5, 'El documento debe tener al menos 5 caracteres'),
  active: z.boolean().default(true),
});

export const updateOwnerSchema = createOwnerSchema.partial();

export type CreateOwnerDto = z.infer<typeof createOwnerSchema>;
export type UpdateOwnerDto = z.infer<typeof updateOwnerSchema>;
