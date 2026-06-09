import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    include: {
      recipes: true,
    },
  });

  return (
    <main>
      <h1>Categories</h1>

      <ul>
        {categories.map((category) => (
          <li key={category.id}>
            <Link href={`/categories/${category.slug}`}>
              {category.name} ({category.recipes.length})
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}