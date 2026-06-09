import { prisma } from "@/lib/prisma";

export default async function Home() {
  const categories = await prisma.category.findMany();

  return (
    <main>
      <h1>Recipe Manager</h1>

      <ul>
        {categories.map((category) => (
          <li key={category.id}>{category.name}</li>
        ))}
      </ul>
    </main>
  );
}