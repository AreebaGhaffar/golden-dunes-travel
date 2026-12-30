import Image from "next/image";
import { getGallery } from "@/lib/data";
import { SectionTitle } from "@/components/Cards";
export const dynamic = "force-dynamic";
export const metadata = { title: "Gallery" };
export default async function GalleryPage() {
  const images = await getGallery();
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <SectionTitle eyebrow="Gallery" title="Moments in Gold" />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((g) => (
          <figure key={g.id} className="card group">
            <div className="relative h-64 overflow-hidden">
              <Image src={g.imageUrl} alt={g.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <figcaption className="p-4">
              <p className="font-display text-lg">{g.title}</p>
              {g.caption && <p className="text-sm text-navy-900/60">{g.caption}</p>}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
