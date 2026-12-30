import Link from "next/link";
import Image from "next/image";
import { getSettings, getDestinations, getPackages, getArticles, whatsappLink } from "@/lib/data";
import { DestinationCard, PackageCard, SectionTitle } from "@/components/Cards";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [s, destinations, packages, articles] = await Promise.all([getSettings(), getDestinations(), getPackages(), getArticles()]);
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900">
        <Image src={s.bannerImage} alt="" fill priority className="object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/30 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 sm:py-36">
          <Image src={s.logoUrl} alt={s.siteName} width={110} height={110} className="mx-auto rounded-full object-cover ring-2 ring-gold-500/70" />
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl leading-tight text-white sm:text-6xl">{s.bannerHeading}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">{s.bannerSubtext}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/packages" className="btn-gold">Explore Packages</Link>
            <Link href="/book" className="btn-outline">Book Your Trip</Link>
            <a href={whatsappLink(s.whatsapp, "Hello Golden Dunes! I would like to plan a trip.")} target="_blank" rel="noreferrer" className="btn-outline !border-emerald-400/70 !text-emerald-300">WhatsApp Us</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionTitle eyebrow="Welcome" title={s.siteName} sub={s.homeIntro} />
        <div className="mt-10 grid gap-6 text-center sm:grid-cols-3">
          {[["Local Experts", "Guides and drivers we know by name, in every destination."], ["Honest Pricing", "Clear package prices with inclusions listed up front."], ["24/7 Support", "Real humans on WhatsApp before, during and after your trip."]].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-900/5">
              <div className="mx-auto mb-3 h-1 w-12 rounded bg-gold-500" />
              <h3 className="font-display text-xl">{t}</h3>
              <p className="mt-2 text-sm text-navy-900/70">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand-100/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle eyebrow="Destinations" title="Places That Stay With You" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.slice(0, 6).map((d) => <DestinationCard key={d.slug} d={d} />)}
          </div>
          <div className="mt-8 text-center"><Link href="/destinations" className="btn-navy">All Destinations</Link></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionTitle eyebrow="Packages" title="Signature Journeys" sub="Combine multiple destinations and packages in one booking — we handle the rest." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.slice(0, 6).map((p) => <PackageCard key={p.slug} p={p} />)}
        </div>
        <div className="mt-8 text-center"><Link href="/packages" className="btn-navy">All Packages</Link></div>
      </section>

      <section className="bg-navy-900 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-400">Journal</p>
            <h2 className="mt-2 font-display text-3xl text-white sm:text-4xl">Stories From the Sands</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <article key={a.slug} className="card">
                <Link href={`/articles/${a.slug}`}>
                  <div className="relative h-44"><Image src={a.imageUrl} alt={a.title} fill className="object-cover" /></div>
                  <div className="p-5">
                    <h3 className="font-display text-lg">{a.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-navy-900/70">{a.excerpt}</p>
                    <span className="mt-3 inline-block text-sm font-semibold text-gold-600">Read article →</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
