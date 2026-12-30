import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPackage, getSettings, money, whatsappLink } from "@/lib/data";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPackage((await params).slug);
  return p ? { title: p.title, description: p.shortDesc } : {};
}
export default async function PackageDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, s] = await Promise.all([getPackage(slug), getSettings()]);
  if (!p) notFound();
  const gallery = Array.isArray(p.gallery) ? (p.gallery as string[]) : [p.imageUrl];
  return (
    <div>
      <section className="relative h-[45vh] min-h-72 overflow-hidden bg-navy-900">
        <Image src={p.imageUrl} alt={p.title} fill className="object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-10 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-400">{p.destination?.name || "Golden Dunes"} · {p.durationDays} days{p.durationNights ? ` / ${p.durationNights} nights` : ""}</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl text-white sm:text-5xl">{p.title}</h1>
        </div>
      </section>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="space-y-4 text-lg leading-relaxed text-navy-900/85">
            {p.description.split("\n").filter(Boolean).map((para, i) => <p key={i}>{para}</p>)}
          </div>
          <h2 className="mt-10 font-display text-2xl">What&apos;s Included</h2>
          <ul className="mt-4 space-y-2">
            {p.inclusions.split("\n").filter(Boolean).map((item, i) => (
              <li key={i} className="flex gap-2 text-navy-900/85"><span className="text-gold-600">✦</span>{item}</li>
            ))}
          </ul>
          {p.exclusions && (
            <>
              <h2 className="mt-8 font-display text-2xl">Not Included</h2>
              <ul className="mt-4 space-y-2">
                {p.exclusions.split("\n").filter(Boolean).map((item, i) => (
                  <li key={i} className="flex gap-2 text-navy-900/70"><span>–</span>{item}</li>
                ))}
              </ul>
            </>
          )}
          {gallery.length > 1 && (
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {gallery.map((src, i) => (
                <div key={i} className="relative h-52 overflow-hidden rounded-2xl"><Image src={src} alt={`${p.title} photo ${i + 1}`} fill className="object-cover" /></div>
              ))}
            </div>
          )}
        </div>
        <aside className="h-fit rounded-2xl bg-navy-900 p-6 text-white">
          <p className="text-sm text-white/70">Price per person</p>
          <p className="mt-1 font-display text-4xl text-gold-300">{money(p.price as never, p.currency)}</p>
          <p className="mt-2 text-sm text-white/80">{p.durationDays} days{p.durationNights ? ` / ${p.durationNights} nights` : ""}{p.destination ? ` · ${p.destination.name}` : ""}</p>
          <Link href={`/book?package=${p.slug}`} className="btn-gold mt-6 w-full">Book This Package</Link>
          <a href={whatsappLink(s.whatsapp, `Hello! I am interested in "${p.title}".`)} target="_blank" rel="noreferrer" className="btn-outline mt-3 w-full !border-emerald-400/70 !text-emerald-300">Ask on WhatsApp</a>
          <p className="mt-4 text-xs text-white/60">Booking is a request — no payment now. We confirm availability and final price by email/WhatsApp.</p>
        </aside>
      </div>
    </div>
  );
}
