import { prisma } from "@/lib/prisma";
import { whatsappLink } from "@/lib/data";
import { updateInquiryStatusAction } from "@/lib/actions/admin";
import { AdminHeader } from "@/components/AdminBits";
export const dynamic = "force-dynamic";
const STATUSES = ["NEW", "READ", "REPLIED", "CLOSED"];
export default async function AdminInquiries() {
  const inquiries = await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminHeader title="Inquiries" />
      <div className="mt-6 space-y-4">
        {inquiries.length === 0 && <p className="text-navy-900/60">No inquiries yet.</p>}
        {inquiries.map((inq) => (
          <article key={inq.id} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-900/5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-display text-xl">{inq.subject}</p>
                <p className="mt-1 text-sm text-navy-900/70">
                  {inq.name} · <a href={`mailto:${inq.email}`} className="hover:underline">{inq.email}</a>
                  {inq.phone && <> · <a href={whatsappLink(inq.phone)} target="_blank" rel="noreferrer" className="text-emerald-700 hover:underline">{inq.phone} (WhatsApp)</a></>}
                  {" "}· {inq.createdAt.toISOString().slice(0, 10)}
                </p>
              </div>
              <form action={updateInquiryStatusAction} className="flex items-center gap-2">
                <input type="hidden" name="id" value={inq.id} />
                <select name="status" defaultValue={inq.status} className="input !w-auto !py-2">
                  {STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
                </select>
                <button className="btn-navy !px-4 !py-2">Update</button>
              </form>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm text-navy-900/85">{inq.message}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
