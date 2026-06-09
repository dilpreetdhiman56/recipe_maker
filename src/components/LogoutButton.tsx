import { signOut } from "@/auth";

export default function LogoutButton() {
  return (
    <form
      style={{ display: "inline" }}
      action={async () => {
        "use server";
        await signOut({
          redirectTo: "/login",
        });
      }}
    >
      <button type="submit">Logout</button>
    </form>
  );
}