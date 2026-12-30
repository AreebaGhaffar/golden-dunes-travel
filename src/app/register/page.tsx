import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import AuthForm from "@/components/AuthForm";
import { registerAction } from "@/lib/actions/auth";
export const metadata = { title: "Register" };
export default function RegisterPage() {
  return (
    <AuthShell title="Create Account">
      <AuthForm action={registerAction} submitLabel="Register">
        <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" required className="input" autoComplete="name" /></div>
        <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required className="input" autoComplete="email" /></div>
        <div><label className="label" htmlFor="phone">Phone / WhatsApp (optional)</label><input id="phone" name="phone" className="input" autoComplete="tel" /></div>
        <div><label className="label" htmlFor="password">Password (min 8 characters)</label><input id="password" name="password" type="password" required minLength={8} className="input" autoComplete="new-password" /></div>
      </AuthForm>
      <p className="mt-4 text-center text-sm text-navy-900/70">Already have an account? <Link href="/login" className="font-medium text-gold-600 hover:underline">Login</Link></p>
    </AuthShell>
  );
}
