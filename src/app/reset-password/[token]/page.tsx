import AuthShell from "@/components/AuthShell";
import AuthForm from "@/components/AuthForm";
import { resetPasswordAction } from "@/lib/actions/auth";
export const metadata = { title: "Set New Password" };
export default async function ResetPasswordPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return (
    <AuthShell title="Set New Password">
      <AuthForm action={resetPasswordAction} submitLabel="Save New Password">
        <input type="hidden" name="token" value={token} />
        <div><label className="label" htmlFor="password">New password (min 8 characters)</label><input id="password" name="password" type="password" required minLength={8} className="input" autoComplete="new-password" /></div>
      </AuthForm>
    </AuthShell>
  );
}
