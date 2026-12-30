import Link from "next/link";
import Image from "next/image";
import { money } from "@/lib/data";

export function DestinationCard({ d }: { d: { slug: string; name: string; country: string; shortDesc: string; imageUrl: string } }) {
  return (
    <article className="card group">
      <Link href={`/destinations/${d.slug}`}>
        <div className="relative h-52 overflow-hidden">
          <Image src={d.imageUrl} alt={d.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute left-3 top-3 rounded-full bg-navy-900/80 px-3 py-1 text-xs font-medium text-gold-300">{d.country}</span>
        </div>
        <div className="p-5">
          <h3 className="font-display text-xl text-navy-900">{d.name}</h3>
          <p className="mt-2 line-clamp-2 text-sm text-navy-900/70">{d.shortDesc}</p>
          <span className="mt-3 inline-block text-sm font-semibold text-gold-600">Explore →</span>
        </div>
      </Link>
    </article>
  );
}

export function PackageCard({ p }: { p: { slug: string; title: string; shortDesc: string; imageUrl: string; price: unknown; currency?: string; durationDays: number; durationNights?: number; destination?: { name: string } | null } }) {
  return (
    <article className="card group flex flex-col">
      <Link href={`/packages/${p.slug}`} className="flex flex-1 flex-col">
        <div className="relative h-52 overflow-hidden">
          <Image src={p.imageUrl} alt={p.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute right-3 top-3 rounded-full bg-gold-500 px-3 py-1 text-sm font-bold text-navy-950">{money(p.price as number, p.currency || "USD")}</span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">{p.destination?.name || "Golden Dunes"} · {p.durationDays} days{p.durationNights ? ` / ${p.durationNights} nights` : ""}</p>
          <h3 className="mt-1 font-display text-xl text-navy-900">{p.title}</h3>
          <p className="mt-2 line-clamp-2 flex-1 text-sm text-navy-900/70">{p.shortDesc}</p>
          <span className="mt-3 text-sm font-semibold text-gold-600">View package →</span>
        </div>
      </Link>
    </article>
  );
}

export function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-600">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl text-navy-900 sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-navy-900/70">{sub}</p>}
    </div>
  );
}
