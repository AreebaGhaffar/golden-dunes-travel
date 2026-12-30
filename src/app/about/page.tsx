import Image from "next/image";
import Link from "next/link";
import { getSettings } from "@/lib/data";
export const dynamic = "force-dynamic";
export const metadata = { title: "About Us" };
export default async function AboutPage() {
  const s = await getSettings();
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <Image src={s.logoUrl} alt={s.siteName} width={120} height={120} className="mx-auto rounded-full object-cover ring-2 ring-gold-500/60" />
        <h1 className="mt-6 font-display text-4xl">About {s.siteName}</h1>
        <p className="mt-2 text-xs uppercase tracking-[0.3em] text-gold-600">{s.tagline}</p>
      </div>
      <div className="mt-10 space-y-5 text-lg leading-relaxed text-navy-900/85">
        {s.aboutText.split("\n").filter(Boolean).map((para, i) => <p key={i}>{para}</p>)}
      </div>
      <div className="mt-10 text-center"><Link href="/packages" className="btn-gold">Start Your Journey</Link></div>
    </div>
  );
}
