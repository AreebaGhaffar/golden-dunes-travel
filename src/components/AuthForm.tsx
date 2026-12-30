"use client";
import { useActionState } from "react";
import type { FormState } from "@/lib/actions/auth";

type Action = (prev: FormState, fd: FormData) => Promise<FormState>;

export default function AuthForm({ action, submitLabel, children }: { action: Action; submitLabel: string; children: React.ReactNode }) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form action={formAction} className="space-y-4">
      {state.error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">{state.error}</p>}
      {state.success && <p className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800 ring-1 ring-emerald-200">{state.success}</p>}
      {children}
      <button disabled={pending} className="btn-gold w-full disabled:opacity-60">{pending ? "Please wait…" : submitLabel}</button>
    </form>
  );
}
