import { signIn } from "@/auth";

export default function LoginPage() {
  return (
    <main>
      <h1>Login</h1>

      <form
        action={async (formData) => {
          "use server";

          await signIn("credentials", {
            email: formData.get("email"),
            password: formData.get("password"),
            redirectTo: "/dashboard",
          });
        }}
      >
        <div>
          <label>Email</label>
          <br />
          <input name="email" type="email" required />
        </div>

        <br />

        <div>
          <label>Password</label>
          <br />
          <input name="password" type="password" required />
        </div>

        <br />

        <button type="submit">Login</button>
      </form>
    </main>
  );
}