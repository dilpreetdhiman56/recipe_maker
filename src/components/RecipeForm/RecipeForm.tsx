"use client";

import { useState } from "react";

type Category = {
  id: string;
  name: string;
};

type RecipeFormProps = {
  categories: Category[];
  action: (formData: FormData) => Promise<void>;
};

export default function RecipeForm({ categories, action }: RecipeFormProps) {
  const [ingredients, setIngredients] = useState([""]);
  const [directions, setDirections] = useState([""]);

  return (
    <form action={action}>
      <div>
        <label>Title</label>
        <br />
        <input name="title" type="text" required />
      </div>

      <br />

      <div>
        <label>Description</label>
        <br />
        <textarea name="description" required />
      </div>

      <br />

      <div>
        <label>Prep Time</label>
        <br />
        <input name="prepTime" type="number" required />
      </div>

      <br />

      <div>
        <label>Cook Time</label>
        <br />
        <input name="cookTime" type="number" required />
      </div>

      <br />

      <div>
        <label>Servings</label>
        <br />
        <input name="servings" type="number" required />
      </div>

      <h2>Ingredients</h2>

      {ingredients.map((_, index) => (
        <div key={index}>
          <input
            name="ingredients"
            type="text"
            placeholder={`Ingredient ${index + 1}`}
            required
          />

          <button
            type="button"
            onClick={() =>
              setIngredients(ingredients.filter((_, i) => i !== index))
            }
          >
            Remove
          </button>
        </div>
      ))}

      <button type="button" onClick={() => setIngredients([...ingredients, ""])}>
        Add Ingredient
      </button>

      <h2>Directions</h2>

      {directions.map((_, index) => (
        <div key={index}>
          <textarea
            name="directions"
            placeholder={`Step ${index + 1}`}
            required
          />

          <button
            type="button"
            onClick={() =>
              setDirections(directions.filter((_, i) => i !== index))
            }
          >
            Remove
          </button>
        </div>
      ))}

      <button type="button" onClick={() => setDirections([...directions, ""])}>
        Add Step
      </button>

      <h2>Categories</h2>

        {categories.map((category) => (
        <div key={category.id}>
            <label>
            <input
                type="checkbox"
                name="categories"
                value={category.id}
            />
            {category.name}
            </label>
        </div>
        ))}

      <br />
      <br />

      <button type="submit">Create Recipe</button>
    </form>
  );
}