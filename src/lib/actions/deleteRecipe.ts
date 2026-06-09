import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function deleteRecipe(recipeId: string) {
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
    throw new Error("You can only delete your own recipes");
  }

  await prisma.recipe.delete({
    where: { id: recipeId },
  });

  redirect("/dashboard");
}