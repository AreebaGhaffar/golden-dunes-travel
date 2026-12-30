import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { money } from "@/lib/data";
import { logoutAction } from "@/lib/actions/auth";
export const dynamic = "force-dynamic";
export const metadata = { title: "My Account" };

const statusStyle: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800", CONFIRMED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-red-100 text-red-700", COMPLETED: "bg-navy-900 text-gold-300",
};

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ booked?: string }> }) {
  const session = await requireUser();
  const { booked } = await searchParams;
  const bookings = await prisma.booking.findMany({
    where: { userId: session.userId }, include: { items: true }, orderBy: { createdAt: "desc" },
  });
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl">My Account</h1>
          <p className="mt-1 text-navy-900/70">{session.name} · {session.email}</p>
        </div>
        <div className="flex gap-3">
          {session.role === "ADMIN" && <Link href="/admin" className="btn-navy">Admin Panel</Link>}
          <Link href="/book" className="btn-gold">New Booking</Link>
          <form action={logoutAction}><button className="btn-navy !bg-white !text-navy-900 ring-1 ring-navy-900/15">Logout</button></form>
        </div>
      </div>
      {booked && (
        <p className="mt-6 rounded-2xl bg-emerald-50 px-5 py-4 text-emerald-900 ring-1 ring-emerald-200">
          🎉 Booking request <strong>{booked}</strong> received! We will confirm availability and final price by email and WhatsApp shortly.
        </p>
      )}
      <h2 className="mt-10 font-display text-2xl">My Bookings</h2>
      {bookings.length === 0 ? (
        <div className="mt-4 rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-navy-900/5">
          <p className="text-navy-900/70">No bookings yet. Your next adventure is waiting.</p>
          <Link href="/packages" className="btn-gold mt-4">Browse Packages</Link>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {bookings.map((bk) => (
            <article key={bk.id} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-900/5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-display text-xl">{bk.reference}</p>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyle[bk.status]}`}>{bk.status}</span>
              </div>
              <p className="mt-2 text-sm text-navy-900/70">
                Travel date: <strong>{bk.travelDate.toISOString().slice(0, 10)}</strong> · Travellers: <strong>{bk.travellers}</strong> · Estimated total: <strong>{money(bk.totalEstimate as never, bk.currency)}</strong>
              </p>
              <ul className="mt-3 space-y-1 text-sm">
                {bk.items.map((item) => (
                  <li key={item.id} className="flex gap-2"><span className="text-gold-600">✦</span>{item.title} <span className="text-navy-900/50">({item.kind === "PACKAGE" ? "Package" : "Destination"})</span></li>
                ))}
              </ul>
              {bk.notes && <p className="mt-3 text-sm text-navy-900/60">Notes: {bk.notes}</p>}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
