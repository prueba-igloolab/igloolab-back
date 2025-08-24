import { z } from 'zod';

export const productCreateSchema = z.object({
  name: z.string().trim().min(1, 'name es requerido').max(255),
  description: z.string().trim().min(1, 'description es requerido'),
  price: z.union([
    z.number().finite().nonnegative(),
    z.string().regex(/^\d+(\.\d{1,2})?$/, 'price debe tener hasta 2 decimales')
  ]).transform((v) => typeof v === 'number' ? v : parseFloat(v))
     .refine((v) => v >= 0, 'price no puede ser negativo')
});

export type ProductCreateDTO = z.infer<typeof productCreateSchema>;
