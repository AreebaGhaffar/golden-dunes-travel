import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { money } from "@/lib/data";
import { createBookingAction } from "@/lib/actions/booking";
import AuthForm from "@/components/AuthForm";
export const dynamic = "force-dynamic";
export const metadata = { title: "Book Your Trip" };

export default async function BookPage({ searchParams }: { searchParams: Promise<{ package?: string; destination?: string }> }) {
  const session = await requireUser();
  const { package: pkgSlug, destination: destSlug } = await searchParams;
  const [destinations, packages, user] = await Promise.all([
    prisma.destination.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }),
    prisma.package.findMany({ where: { active: true }, include: { destination: true }, orderBy: { sortOrder: "asc" } }),
    prisma.user.findUnique({ where: { id: session.userId } }),
  ]);
  const today = new Date().toISOString().slice(0, 10);
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="text-center font-display text-4xl">Book Your Trip</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-navy-900/70">
        Select one or multiple destinations and packages, choose your date, and send the request.
        No payment now — we confirm availability and the final price by email and WhatsApp.
      </p>
      <div className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-navy-900/5 sm:p-8">
        <AuthForm action={createBookingAction} submitLabel="Send Booking Request">
          <fieldset>
            <legend className="label !text-base font-semibold">Destinations (select any)</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {destinations.map((d) => (
                <label key={d.id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-navy-900/10 px-4 py-3 text-sm hover:border-gold-500 has-checked:border-gold-500 has-checked:bg-sand-100">
                  <input type="checkbox" name="destinationIds" value={d.id} defaultChecked={d.slug === destSlug} className="h-4 w-4 accent-[#b8923f]" />
                  <span><span className="font-medium">{d.name}</span> <span className="text-navy-900/50">· {d.country}</span></span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="label !text-base font-semibold">Packages (select any)</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {packages.map((p) => (
                <label key={p.id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-navy-900/10 px-4 py-3 text-sm hover:border-gold-500 has-checked:border-gold-500 has-checked:bg-sand-100">
                  <input type="checkbox" name="packageIds" value={p.id} defaultChecked={p.slug === pkgSlug} className="mt-0.5 h-4 w-4 accent-[#b8923f]" />
                  <span>
                    <span className="font-medium">{p.title}</span>
                    <span className="block text-navy-900/50">{p.durationDays} days · {money(p.price as never, p.currency)} per person</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label" htmlFor="customerName">Your name *</label><input id="customerName" name="customerName" required defaultValue={user?.name || session.name} className="input" /></div>
            <div><label className="label" htmlFor="customerPhone">Phone / WhatsApp *</label><input id="customerPhone" name="customerPhone" required defaultValue={user?.phone || ""} className="input" placeholder="+971 50 000 0000" /></div>
            <div><label className="label" htmlFor="travelDate">Travel date *</label><input id="travelDate" name="travelDate" type="date" required min={today} className="input" /></div>
            <div><label className="label" htmlFor="travellers">Number of travellers *</label><input id="travellers" name="travellers" type="number" required min={1} max={100} defaultValue={2} className="input" /></div>
          </div>
          <div><label className="label" htmlFor="notes">Notes (optional)</label><textarea id="notes" name="notes" rows={3} className="input" placeholder="Honeymoon, dietary needs, hotel preferences…" /></div>
        </AuthForm>
      </div>
    </div>
  );
}
