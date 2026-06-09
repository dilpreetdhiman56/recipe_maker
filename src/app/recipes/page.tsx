import { prisma } from "@/lib/prisma";
import RecipeCard from "@/components/RecipeCard/RecipeCard";

export default async function RecipesPage() {
  const recipes = await prisma.recipe.findMany({
    include: {
      author: true,
      categories: {
        include: {
          category: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main>
      <h1>All Recipes</h1>

      {recipes.length === 0 ? (
        <p>No recipes yet.</p>
      ) : (
        <div>
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              id={recipe.id}
              title={recipe.title}
              description={recipe.description}
              authorName={recipe.author.name}
              prepTime={recipe.prepTime}
              cookTime={recipe.cookTime}
              categories={recipe.categories.map((item) => item.category.name)}
            />
          ))}
        </div>
      )}
    </main>
  );
}