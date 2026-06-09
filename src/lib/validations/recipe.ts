import { z } from "zod";

export const recipeSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  prepTime: z.coerce.number().min(1),
  cookTime: z.coerce.number().min(1),
  servings: z.coerce.number().min(1),
});