import Link from "next/link";
import { getSettings, whatsappLink } from "@/lib/data";

export default async function Footer() {
  const s = await getSettings();
  return (
    <footer className="bg-navy-950 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <p className="font-display text-xl text-gold-300">{s.siteName}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.3em] text-white/50">{s.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed">{s.bannerSubtext}</p>
        </div>
        <div>
          <p className="font-semibold text-gold-300">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[["Destinations", "/destinations"], ["Packages", "/packages"], ["Gallery", "/gallery"], ["Articles", "/articles"], ["Book a Trip", "/book"]].map(([l, h]) => (
              <li key={h}><Link href={h} className="hover:text-gold-300">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-gold-300">Company</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[["About Us", "/about"], ["Contact", "/contact"], ["My Account", "/account"], ["Login", "/login"], ["Register", "/register"]].map(([l, h]) => (
              <li key={h}><Link href={h} className="hover:text-gold-300">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-gold-300">Contact</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>{s.address}</li>
            <li><a href={`mailto:${s.email}`} className="hover:text-gold-300">{s.email}</a></li>
            <li><a href={whatsappLink(s.whatsapp)} target="_blank" rel="noreferrer" className="text-emerald-300 hover:text-emerald-200">{s.phone} (WhatsApp)</a></li>
            {s.whatsapp2 && <li><a href={whatsappLink(s.whatsapp2)} target="_blank" rel="noreferrer" className="text-emerald-300 hover:text-emerald-200">+{s.whatsapp2.replace(/[^0-9]/g, "")} (WhatsApp)</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {s.siteName}. All rights reserved.
      </div>
    </footer>
  );
}
