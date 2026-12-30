import Link from "next/link";

export function AdminHeader({ title, newHref, newLabel }: { title: string; newHref?: string; newLabel?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="font-display text-3xl">{title}</h1>
      {newHref && <Link href={newHref} className="btn-gold !px-4 !py-2">{newLabel || "+ Add New"}</Link>}
    </div>
  );
}

export function DeleteButton({ action, id, label = "Delete" }: { action: (fd: FormData) => Promise<void>; id: number; label?: string }) {
  return (
    <form action={action} className="inline">
      <input type="hidden" name="id" value={id} />
      <button className="text-sm font-medium text-red-600 hover:underline">{label}</button>
    </form>
  );
}

export function Field({ label, name, defaultValue, type = "text", required, placeholder }: { label: string; name: string; defaultValue?: string | number; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} defaultValue={defaultValue} required={required} placeholder={placeholder} step={type === "number" ? "any" : undefined} className="input" />
    </div>
  );
}

export function TextArea({ label, name, defaultValue, rows = 4, hint }: { label: string; name: string; defaultValue?: string; rows?: number; hint?: string }) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <textarea id={name} name={name} defaultValue={defaultValue} rows={rows} className="input" />
      {hint && <p className="mt-1 text-xs text-navy-900/50">{hint}</p>}
    </div>
  );
}

export function Check({ label, name, defaultChecked }: { label: string; name: string; defaultChecked?: boolean }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="h-4 w-4 accent-[#b8923f]" /> {label}
    </label>
  );
}

export function FormCard({ action, children, submit = "Save" }: { action: (fd: FormData) => Promise<void>; children: React.ReactNode; submit?: string }) {
  return (
    <form action={action} className="mt-6 space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-900/5">
      {children}
      <button className="btn-gold">{submit}</button>
    </form>
  );
}
