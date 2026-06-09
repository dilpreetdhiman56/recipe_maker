import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { recipeSchema } from "@/lib/validations/recipe";
import { redirect } from "next/navigation";

export async function updateRecipe(recipeId: string, formData: FormData) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("Unauthorized");
  }

  const recipe = await prisma.recipe.findUnique({
    where: { id: recipeId },
    include: { author: true },
  });

  if (!recipe) {
    throw new Error("Recipe not found");
  }

  if (recipe.author.email !== session.user.email) {
    throw new Error("You can only edit your own recipes");
  }

  const result = recipeSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    prepTime: formData.get("prepTime"),
    cookTime: formData.get("cookTime"),
    servings: formData.get("servings"),
  });

  if (!result.success) {
    throw new Error("Invalid recipe data");
  }

  await prisma.recipe.update({
    where: { id: recipeId },
    data: result.data,
  });

  redirect(`/recipes/${recipeId}`);
}