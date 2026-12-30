import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { money } from "@/lib/data";
import { deletePackageAction } from "@/lib/actions/admin";
import { AdminHeader, DeleteButton } from "@/components/AdminBits";
export const dynamic = "force-dynamic";
export default async function AdminPackages() {
  const rows = await prisma.package.findMany({ include: { destination: true }, orderBy: [{ sortOrder: "asc" }, { id: "asc" }] });
  return (
    <div>
      <AdminHeader title="Packages" newHref="/admin/packages/new" newLabel="+ Add Package" />
      <div className="mt-6 space-y-3">
        {rows.map((p) => (
          <div key={p.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy-900/5">
            <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg"><Image src={p.imageUrl} alt={p.title} fill className="object-cover" /></div>
            <div className="min-w-0 flex-1">
              <p className="font-medium">{p.title}</p>
              <p className="truncate text-sm text-navy-900/60">{p.destination?.name || "No destination"} · {p.durationDays} days · {money(p.price as never, p.currency)}{p.featured ? " · ★ Featured" : ""}{!p.active ? " · Hidden" : ""}</p>
            </div>
            <Link href={`/admin/packages/${p.id}`} className="text-sm font-medium text-gold-600 hover:underline">Edit</Link>
            <DeleteButton action={deletePackageAction} id={p.id} />
          </div>
        ))}
        {rows.length === 0 && <p className="text-navy-900/60">No packages yet.</p>}
      </div>
    </div>
  );
}
