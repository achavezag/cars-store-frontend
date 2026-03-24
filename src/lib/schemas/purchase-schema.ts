import { z } from "zod";

export const purchaseSchema = z.object({
  makeId: z.string().uuid(),

  description: z.string()
    .min(1, "Description is required"),

  cars: z.array(
    z.object({
      modelId: z.string().uuid(),
      year: z.number().min(1900).max(new Date().getFullYear()),
      color: z.string(),
      mileage: z.number().min(0),
      unitPrice: z.number().min(0),
      quantity: z.number().min(1),
    })
  ).min(1)
});