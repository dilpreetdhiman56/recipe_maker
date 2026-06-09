import Link from "next/link";
import { auth } from "@/auth";
import LogoutButton from "../LogoutButton";

export default async function Navigation() {
  const session = await auth();

  return (
    <nav style={{ marginBottom: "20px" }}>
      <Link href="/">Home</Link> |{" "}
      <Link href="/recipes">Recipes</Link> |{" "}
      <Link href="/categories">Categories</Link>

      {session ? (
        <>
          {" | "}
          <Link href="/dashboard">Dashboard</Link>
          {" | "}
          <Link href="/recipes/new">Create Recipe</Link>
          {" | "}
          <LogoutButton />
        </>
      ) : (
        <>
          {" | "}
          <Link href="/login">Login</Link>
          {" | "}
          <Link href="/signup">Sign Up</Link>
        </>
      )}
    </nav>
  );
}