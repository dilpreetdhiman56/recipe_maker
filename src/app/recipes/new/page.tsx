import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { createRecipe } from "@/lib/actions/createRecipe";
import { redirect } from "next/navigation";

export default async function NewRecipePage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  const categories = await prisma.category.findMany();

  return (
    <main>
      <h1>Create Recipe</h1>

      <form action={createRecipe}>
        <label>Title</label>
        <br />
        <input name="title" type="text" required />

        <br />
        <br />

        <label>Description</label>
        <br />
        <textarea name="description" required />

        <br />
        <br />

        <label>Prep Time</label>
        <br />
        <input name="prepTime" type="number" required />

        <br />
        <br />

        <label>Cook Time</label>
        <br />
        <input name="cookTime" type="number" required />

        <br />
        <br />

        <label>Servings</label>
        <br />
        <input name="servings" type="number" required />

        <h2>Ingredients</h2>
        <input name="ingredients" type="text" required placeholder="Ingredient 1" />
        <br />
        <input name="ingredients" type="text" placeholder="Ingredient 2" />
        <br />
        <input name="ingredients" type="text" placeholder="Ingredient 3" />

        <h2>Directions</h2>
        <textarea name="directions" required placeholder="Step 1" />
        <br />
        <textarea name="directions" placeholder="Step 2" />
        <br />
        <textarea name="directions" placeholder="Step 3" />

        <h2>Categories</h2>
        {categories.map((category) => (
          <div key={category.id}>
            <label>
              <input type="checkbox" name="categories" value={category.id} />
              {category.name}
            </label>
          </div>
        ))}

        <br />

        <button type="submit">Create Recipe</button>
      </form>
    </main>
  );
}