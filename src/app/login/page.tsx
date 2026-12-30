import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import AuthForm from "@/components/AuthForm";
import { loginAction } from "@/lib/actions/auth";
export const metadata = { title: "Login" };
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <AuthShell title="Welcome Back">
      <AuthForm action={loginAction} submitLabel="Login">
        <input type="hidden" name="next" value={next || ""} />
        <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required className="input" autoComplete="email" /></div>
        <div><label className="label" htmlFor="password">Password</label><input id="password" name="password" type="password" required className="input" autoComplete="current-password" /></div>
      </AuthForm>
      <p className="mt-4 text-center text-sm text-navy-900/70">
        <Link href="/forgot-password" className="font-medium text-gold-600 hover:underline">Forgot password?</Link>
        {" · "}New here? <Link href="/register" className="font-medium text-gold-600 hover:underline">Create account</Link>
      </p>
    </AuthShell>
  );
}
