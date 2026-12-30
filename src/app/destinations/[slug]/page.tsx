import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDestination, getSettings, whatsappLink } from "@/lib/data";
import { PackageCard } from "@/components/Cards";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const d = await getDestination((await params).slug);
  return d ? { title: d.name, description: d.shortDesc } : {};
}
export default async function DestinationDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [d, s] = await Promise.all([getDestination(slug), getSettings()]);
  if (!d) notFound();
  const gallery = Array.isArray(d.gallery) ? (d.gallery as string[]) : [d.imageUrl];
  return (
    <div>
      <section className="relative h-[45vh] min-h-72 overflow-hidden bg-navy-900">
        <Image src={d.imageUrl} alt={d.name} fill className="object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-10 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-400">{d.country}</p>
          <h1 className="mt-2 font-display text-4xl text-white sm:text-5xl">{d.name}</h1>
          <p className="mt-2 max-w-2xl text-white/85">{d.shortDesc}</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="space-y-4 text-lg leading-relaxed text-navy-900/85">
              {d.description.split("\n").filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {gallery.length > 1 && (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {gallery.map((src, i) => (
                  <div key={i} className="relative h-52 overflow-hidden rounded-2xl"><Image src={src} alt={`${d.name} photo ${i + 1}`} fill className="object-cover" /></div>
                ))}
              </div>
            )}
          </div>
          <aside className="h-fit rounded-2xl bg-navy-900 p-6 text-white">
            <h2 className="font-display text-2xl text-gold-300">Visit {d.name}</h2>
            <p className="mt-2 text-sm text-white/80">Add this destination to your booking, alone or combined with packages and other destinations.</p>
            <Link href={`/book?destination=${d.slug}`} className="btn-gold mt-5 w-full">Book This Destination</Link>
            <a href={whatsappLink(s.whatsapp, `Hello! I am interested in ${d.name}.`)} target="_blank" rel="noreferrer" className="btn-outline mt-3 w-full !border-emerald-400/70 !text-emerald-300">Ask on WhatsApp</a>
          </aside>
        </div>
        {d.packages.length > 0 && (
          <>
            <h2 className="mt-16 font-display text-3xl">Packages in {d.name}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {d.packages.map((p) => <PackageCard key={p.slug} p={{ ...p, destination: { name: d.name } }} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
