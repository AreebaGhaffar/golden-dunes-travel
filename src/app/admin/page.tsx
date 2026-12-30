import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { money } from "@/lib/data";
export const dynamic = "force-dynamic";
export const metadata = { title: "Admin Dashboard" };

export default async function AdminDashboard() {
  const [destinations, packages, articles, bookings, pending, inquiries, newInquiries, users, recent] = await Promise.all([
    prisma.destination.count(), prisma.package.count(), prisma.article.count(),
    prisma.booking.count(), prisma.booking.count({ where: { status: "PENDING" } }),
    prisma.inquiry.count(), prisma.inquiry.count({ where: { status: "NEW" } }),
    prisma.user.count(),
    prisma.booking.findMany({ include: { items: true }, orderBy: { createdAt: "desc" }, take: 5 }),
  ]);
  const stats = [
    ["Destinations", destinations, "/admin/destinations"], ["Packages", packages, "/admin/packages"],
    ["Articles", articles, "/admin/articles"], ["Bookings", bookings, "/admin/bookings"],
    ["Pending Bookings", pending, "/admin/bookings"], ["Inquiries", inquiries, "/admin/inquiries"],
    ["New Inquiries", newInquiries, "/admin/inquiries"], ["Users", users, "/admin/users"],
  ] as const;
  return (
    <div>
      <h1 className="font-display text-3xl">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, href]) => (
          <Link key={label} href={href} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy-900/5 transition hover:shadow-md">
            <p className="text-sm text-navy-900/60">{label}</p>
            <p className="mt-1 font-display text-3xl text-navy-900">{value}</p>
          </Link>
        ))}
      </div>
      <h2 className="mt-10 font-display text-2xl">Latest Bookings</h2>
      {recent.length === 0 ? <p className="mt-3 text-navy-900/60">No bookings yet.</p> : (
        <div className="mt-4 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-navy-900/5">
          <table className="w-full text-left text-sm">
            <thead className="bg-sand-100 text-navy-900/70"><tr>{["Reference", "Customer", "Items", "Date", "Travellers", "Estimate", "Status"].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
            <tbody>
              {recent.map((bk) => (
                <tr key={bk.id} className="border-t border-navy-900/5">
                  <td className="px-4 py-3 font-medium">{bk.reference}</td>
                  <td className="px-4 py-3">{bk.customerName}</td>
                  <td className="px-4 py-3">{bk.items.map((i) => i.title).join(", ")}</td>
                  <td className="px-4 py-3">{bk.travelDate.toISOString().slice(0, 10)}</td>
                  <td className="px-4 py-3">{bk.travellers}</td>
                  <td className="px-4 py-3">{money(bk.totalEstimate as never, bk.currency)}</td>
                  <td className="px-4 py-3">{bk.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
