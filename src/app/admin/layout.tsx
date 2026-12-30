import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logoutAction } from "@/lib/actions/auth";

const nav = [
  ["Dashboard", "/admin"], ["Destinations", "/admin/destinations"], ["Packages", "/admin/packages"],
  ["Articles", "/admin/articles"], ["Gallery", "/admin/gallery"], ["Bookings", "/admin/bookings"],
  ["Inquiries", "/admin/inquiries"], ["Users", "/admin/users"], ["Settings", "/admin/settings"],
] as const;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[220px_1fr]">
      <aside className="h-fit rounded-2xl bg-navy-900 p-5 text-white lg:sticky lg:top-24">
        <p className="font-display text-xl text-gold-300">Admin Panel</p>
        <p className="mt-1 truncate text-xs text-white/60">{admin.email}</p>
        <nav className="mt-5 flex flex-wrap gap-1 lg:flex-col">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-lg px-3 py-2 text-sm text-white/85 hover:bg-navy-700 hover:text-gold-300">{label}</Link>
          ))}
        </nav>
        <div className="mt-5 space-y-1 border-t border-white/10 pt-4">
          <Link href="/" className="block rounded-lg px-3 py-2 text-sm text-white/85 hover:bg-navy-700">← View Website</Link>
          <form action={logoutAction}><button className="block w-full rounded-lg px-3 py-2 text-left text-sm text-white/85 hover:bg-navy-700">Logout</button></form>
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
