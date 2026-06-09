import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      recipes: {
        include: {
          recipe: {
            include: {
              author: true,
            },
          },
        },
      },
    },
  });

  if (!category) {
    notFound();
  }

  return (
    <main>
      <h1>{category.name} Recipes</h1>

      {category.recipes.length === 0 ? (
        <p>No recipes in this category yet.</p>
      ) : (
        <ul>
          {category.recipes.map((item) => (
            <li key={item.recipeId}>
              <Link href={`/recipes/${item.recipe.id}`}>
                {item.recipe.title}
              </Link>
              <p>{item.recipe.description}</p>
              <p>By: {item.recipe.author.name}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}