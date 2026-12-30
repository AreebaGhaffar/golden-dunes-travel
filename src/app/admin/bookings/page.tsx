import { prisma } from "@/lib/prisma";
import { money, whatsappLink } from "@/lib/data";
import { updateBookingStatusAction } from "@/lib/actions/admin";
import { AdminHeader } from "@/components/AdminBits";
export const dynamic = "force-dynamic";
const STATUSES = ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"];
export default async function AdminBookings() {
  const bookings = await prisma.booking.findMany({ include: { items: true }, orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminHeader title="Bookings" />
      <div className="mt-6 space-y-4">
        {bookings.length === 0 && <p className="text-navy-900/60">No bookings yet.</p>}
        {bookings.map((bk) => (
          <article key={bk.id} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-900/5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-display text-xl">{bk.reference} — {bk.customerName}</p>
                <p className="mt-1 text-sm text-navy-900/70">
                  <a href={`mailto:${bk.customerEmail}`} className="hover:underline">{bk.customerEmail}</a> ·{" "}
                  <a href={whatsappLink(bk.customerPhone, `Hello ${bk.customerName}, about your booking ${bk.reference}`)} target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">{bk.customerPhone} (WhatsApp)</a>
                </p>
              </div>
              <form action={updateBookingStatusAction} className="flex items-center gap-2">
                <input type="hidden" name="id" value={bk.id} />
                <select name="status" defaultValue={bk.status} className="input !w-auto !py-2">
                  {STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
                </select>
                <button className="btn-navy !px-4 !py-2">Update</button>
              </form>
            </div>
            <p className="mt-3 text-sm text-navy-900/80">
              Travel date: <strong>{bk.travelDate.toISOString().slice(0, 10)}</strong> · Travellers: <strong>{bk.travellers}</strong> · Estimated total: <strong>{money(bk.totalEstimate as never, bk.currency)}</strong> · Booked: {bk.createdAt.toISOString().slice(0, 10)}
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              {bk.items.map((item) => <li key={item.id}>✦ {item.title} <span className="text-navy-900/50">({item.kind === "PACKAGE" ? `Package · ${money(item.price as never, bk.currency)} pp` : "Destination"})</span></li>)}
            </ul>
            {bk.notes && <p className="mt-3 rounded-lg bg-sand-100 px-4 py-3 text-sm">Customer notes: {bk.notes}</p>}
            {bk.aiSummary && <p className="mt-3 rounded-lg bg-navy-900 px-4 py-3 text-sm text-gold-300">✨ AI summary: {bk.aiSummary}</p>}
          </article>
        ))}
      </div>
    </div>
  );
}
