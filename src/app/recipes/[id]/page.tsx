import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";
import { deleteRecipe } from "@/lib/actions/deleteRecipe";

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();

  const recipe = await prisma.recipe.findUnique({
    where: { id },
    include: {
      ingredients: {
        orderBy: { order: "asc" },
      },
      directions: {
        orderBy: { order: "asc" },
      },
      author: true,
      categories: {
        include: {
          category: true,
        },
      },
    },
  });

  if (!recipe) {
    notFound();
  }

  const isOwner = session?.user?.email === recipe.author.email;

  return (
    <main>
      <h1>{recipe.title}</h1>

      <p>{recipe.description}</p>
      <p>By: {recipe.author.name}</p>

      <p>Prep Time: {recipe.prepTime} min</p>
      <p>Cook Time: {recipe.cookTime} min</p>
      <p>Servings: {recipe.servings}</p>

      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((ingredient) => (
          <li key={ingredient.id}>{ingredient.name}</li>
        ))}
      </ul>

      <h2>Directions</h2>
      <ol>
        {recipe.directions.map((direction) => (
          <li key={direction.id}>{direction.step}</li>
        ))}
      </ol>

      <h2>Categories</h2>
      {recipe.categories.length === 0 ? (
        <p>No categories selected.</p>
      ) : (
        <ul>
          {recipe.categories.map((item) => (
            <li key={item.categoryId}>{item.category.name}</li>
          ))}
        </ul>
      )}
      {isOwner && (
        <p>
            <Link href={`/recipes/${recipe.id}/edit`}>Edit Recipe</Link>
        </p>
        )}

      {isOwner && (
        <form
          action={async () => {
            "use server";
            await deleteRecipe(recipe.id);
          }}
        >
          <button type="submit">Delete Recipe</button>
        </form>
      )}
    </main>
  );
}