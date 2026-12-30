import Link from "next/link";
import AuthShell from "@/components/AuthShell";
import AuthForm from "@/components/AuthForm";
import { forgotPasswordAction } from "@/lib/actions/auth";
export const metadata = { title: "Forgot Password" };
export default function ForgotPasswordPage() {
  return (
    <AuthShell title="Reset Password">
      <p className="mb-4 text-sm text-navy-900/70">Enter your account email and we will send you a reset link.</p>
      <AuthForm action={forgotPasswordAction} submitLabel="Send Reset Link">
        <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required className="input" /></div>
      </AuthForm>
      <p className="mt-4 text-center text-sm"><Link href="/login" className="font-medium text-gold-600 hover:underline">Back to login</Link></p>
    </AuthShell>
  );
}
