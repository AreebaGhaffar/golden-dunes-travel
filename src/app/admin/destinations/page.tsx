import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { deleteDestinationAction } from "@/lib/actions/admin";
import { AdminHeader, DeleteButton } from "@/components/AdminBits";
export const dynamic = "force-dynamic";
export default async function AdminDestinations() {
  const rows = await prisma.destination.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] });
  return (
    <div>
      <AdminHeader title="Destinations" newHref="/admin/destinations/new" newLabel="+ Add Destination" />
      <div className="mt-6 space-y-3">
        {rows.map((d) => (
          <div key={d.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy-900/5">
            <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg"><Image src={d.imageUrl} alt={d.name} fill className="object-cover" /></div>
            <div className="min-w-0 flex-1">
              <p className="font-medium">{d.name} <span className="text-sm text-navy-900/50">· {d.country}{d.featured ? " · ★ Featured" : ""}{!d.active ? " · Hidden" : ""}</span></p>
              <p className="truncate text-sm text-navy-900/60">/{d.slug}</p>
            </div>
            <Link href={`/admin/destinations/${d.id}`} className="text-sm font-medium text-gold-600 hover:underline">Edit</Link>
            <DeleteButton action={deleteDestinationAction} id={d.id} />
          </div>
        ))}
        {rows.length === 0 && <p className="text-navy-900/60">No destinations yet.</p>}
      </div>
    </div>
  );
}
