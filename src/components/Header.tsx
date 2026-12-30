import Link from "next/link";
import Image from "next/image";
import { getSession } from "@/lib/auth";
import { getSettings, whatsappLink } from "@/lib/data";
import { logoutAction } from "@/lib/actions/auth";
import MobileMenu from "./MobileMenu";

const links = [
  ["Home", "/"], ["About", "/about"], ["Destinations", "/destinations"],
  ["Packages", "/packages"], ["Gallery", "/gallery"], ["Articles", "/articles"], ["Contact", "/contact"],
] as const;

export default async function Header() {
  const [session, settings] = await Promise.all([getSession(), getSettings()]);
  return (
    <header className="sticky top-0 z-40 bg-navy-900/95 shadow-lg backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image src={settings.logoUrl} alt={settings.siteName} width={48} height={48} className="h-12 w-12 rounded-full object-cover ring-2 ring-gold-500/60" />
          <span className="leading-tight">
            <span className="block font-display text-lg tracking-wide text-gold-300">{settings.siteName}</span>
            <span className="block text-[11px] uppercase tracking-[0.3em] text-white/60">{settings.tagline}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-medium text-white/85 transition hover:text-gold-300">{label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={whatsappLink(settings.whatsapp, "Hello Golden Dunes! I would like to plan a trip.")} target="_blank" rel="noreferrer" className="text-sm font-medium text-emerald-300 hover:text-emerald-200">WhatsApp</a>
          {session ? (
            <>
              <Link href={session.role === "ADMIN" ? "/admin" : "/account"} className="text-sm font-medium text-white/85 hover:text-gold-300">
                {session.role === "ADMIN" ? "Admin" : "My Account"}
              </Link>
              <form action={logoutAction}><button className="btn-gold !px-4 !py-2">Logout</button></form>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-white/85 hover:text-gold-300">Login</Link>
              <Link href="/register" className="btn-gold !px-4 !py-2">Register</Link>
            </>
          )}
        </div>
        <MobileMenu links={links.map(([label, href]) => ({ label, href }))} loggedIn={!!session} isAdmin={session?.role === "ADMIN"} whatsapp={whatsappLink(settings.whatsapp)} />
      </div>
    </header>
  );
}
