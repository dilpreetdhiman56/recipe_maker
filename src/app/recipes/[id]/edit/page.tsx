import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import { updateRecipe } from "@/lib/actions/updateRecipe";

export default async function EditRecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/login");
  }

  const recipe = await prisma.recipe.findUnique({
    where: { id },
    include: {
      author: true,
    },
  });

  if (!recipe) {
    notFound();
  }

  if (recipe.author.email !== session.user.email) {
    redirect(`/recipes/${recipe.id}`);
  }

  return (
    <main>
      <h1>Edit Recipe</h1>

      <form
        action={async (formData) => {
            "use server";
            await updateRecipe(recipe.id, formData);
        }}
        >
        <div>
          <label>Title</label>
          <br />
          <input name="title" type="text" defaultValue={recipe.title} />
        </div>

        <br />

        <div>
          <label>Description</label>
          <br />
          <textarea name="description" defaultValue={recipe.description} />
        </div>

        <br />

        <div>
          <label>Prep Time</label>
          <br />
          <input name="prepTime" type="number" defaultValue={recipe.prepTime} />
        </div>

        <br />

        <div>
          <label>Cook Time</label>
          <br />
          <input name="cookTime" type="number" defaultValue={recipe.cookTime} />
        </div>

        <br />

        <div>
          <label>Servings</label>
          <br />
          <input name="servings" type="number" defaultValue={recipe.servings} />
        </div>

        <br />

        <button type="submit">Update Recipe</button>
      </form>
    </main>
  );
}