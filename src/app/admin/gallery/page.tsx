import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { saveGalleryAction, deleteGalleryAction } from "@/lib/actions/admin";
import { AdminHeader, DeleteButton, Field, Check } from "@/components/AdminBits";
import ImageField from "@/components/ImageField";
export const dynamic = "force-dynamic";
export default async function AdminGallery() {
  const rows = await prisma.galleryImage.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] });
  return (
    <div>
      <AdminHeader title="Gallery" />
      <form action={saveGalleryAction} className="mt-6 space-y-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-900/5">
        <h2 className="font-display text-xl">Add Image</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Title *" name="title" required />
          <Field label="Caption" name="caption" />
          <Field label="Sort order" name="sortOrder" type="number" defaultValue={0} />
        </div>
        <ImageField name="imageUrl" label="Image" />
        <Check label="Active (visible on site)" name="active" defaultChecked />
        <button className="btn-gold">Add to Gallery</button>
      </form>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rows.map((g) => (
          <div key={g.id} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy-900/5">
            <div className="relative h-40"><Image src={g.imageUrl} alt={g.title} fill className="object-cover" /></div>
            <div className="p-4">
              <p className="font-medium">{g.title}{!g.active ? " · Hidden" : ""}</p>
              <p className="truncate text-sm text-navy-900/60">{g.caption || g.imageUrl}</p>
              <div className="mt-2"><DeleteButton action={deleteGalleryAction} id={g.id} /></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
