"use server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { recipeSchema } from "@/lib/validations/recipe";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createRecipe(formData: FormData) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("Unauthorized");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const result = recipeSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    prepTime: formData.get("prepTime"),
    cookTime: formData.get("cookTime"),
    servings: formData.get("servings"),
  });

  if (!result.success) {
    console.log(result.error.flatten());
    throw new Error("Invalid recipe data");
  }

  const ingredients = formData
    .getAll("ingredients")
    .map((item) => item.toString().trim())
    .filter(Boolean);

  const directions = formData
    .getAll("directions")
    .map((item) => item.toString().trim())
    .filter(Boolean);

  const categoryIds = formData
    .getAll("categories")
    .map((item) => item.toString());

  if (ingredients.length === 0) {
    throw new Error("At least one ingredient is required");
  }

  if (directions.length === 0) {
    throw new Error("At least one direction is required");
  }

  const recipe = await prisma.recipe.create({
    data: {
      ...result.data,
      authorId: user.id,

      ingredients: {
        create: ingredients.map((name, index) => ({
          name,
          order: index + 1,
        })),
      },

      directions: {
        create: directions.map((step, index) => ({
          step,
          order: index + 1,
        })),
      },

      categories: {
        create: categoryIds.map((categoryId) => ({
            categoryId,
        })),
      },
    },
  });

  revalidatePath("/recipes");
  revalidatePath("/dashboard");
  revalidatePath("/categories");

  redirect(`/recipes/${recipe.id}`);
}