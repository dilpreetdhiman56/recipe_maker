import { signupUser } from "@/lib/actions/signup";

export default function SignupPage() {
  return (
    <main>
      <h1>Sign Up</h1>

      <form action={signupUser}>
        <div>
          <label>Name</label>
          <br />
          <input name="name" type="text" required />
        </div>

        <br />

        <div>
          <label>Email</label>
          <br />
          <input name="email" type="email" required />
        </div>

        <br />

        <div>
          <label>Password</label>
          <br />
          <input name="password" type="password" required minLength={6} />
        </div>

        <br />

        <button type="submit">Create Account</button>
      </form>
    </main>
  );
}