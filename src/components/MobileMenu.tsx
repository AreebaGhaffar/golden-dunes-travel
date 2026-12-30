"use client";
import { useState } from "react";
import Link from "next/link";
import { logoutAction } from "@/lib/actions/auth";

export default function MobileMenu({ links, loggedIn, isAdmin, whatsapp }: { links: { label: string; href: string }[]; loggedIn: boolean; isAdmin: boolean; whatsapp: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button onClick={() => setOpen(!open)} aria-label="Menu" className="rounded-lg border border-gold-500/50 px-3 py-2 text-gold-300">☰</button>
      {open && (
        <nav className="absolute inset-x-0 top-full space-y-1 bg-navy-900 px-4 pb-4 shadow-xl">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-white/90 hover:bg-navy-700">{l.label}</Link>
          ))}
          <a href={whatsapp} target="_blank" rel="noreferrer" className="block rounded-lg px-3 py-2 text-emerald-300">WhatsApp us</a>
          {loggedIn ? (
            <>
              <Link href={isAdmin ? "/admin" : "/account"} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-gold-300">{isAdmin ? "Admin Panel" : "My Account"}</Link>
              <form action={logoutAction}><button className="block w-full rounded-lg px-3 py-2 text-left text-white/90 hover:bg-navy-700">Logout</button></form>
            </>
          ) : (
            <>
              <Link href="/login" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-white/90">Login</Link>
              <Link href="/register" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-gold-300">Register</Link>
            </>
          )}
        </nav>
      )}
    </div>
  );
}
