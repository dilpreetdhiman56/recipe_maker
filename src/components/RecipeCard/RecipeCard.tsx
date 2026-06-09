import Link from "next/link";

type RecipeCardProps = {
  id: string;
  title: string;
  description: string;
  authorName: string | null;
  prepTime: number;
  cookTime: number;
  categories?: string[];
};

export default function RecipeCard({
  id,
  title,
  description,
  authorName,
  prepTime,
  cookTime,
  categories = [],
}: RecipeCardProps) {
  return (
    <article>
      <h2>
        <Link href={`/recipes/${id}`}>{title}</Link>
      </h2>

      <p>{description}</p>
      <p>By: {authorName ?? "Unknown"}</p>
      <p>
        Prep: {prepTime} min | Cook: {cookTime} min
      </p>

      {categories.length > 0 && (
        <p>
          {categories.map((category) => (
            <span key={category}>{category} </span>
          ))}
        </p>
      )}
    </article>
  );
}