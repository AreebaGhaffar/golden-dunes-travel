import { getSettings, whatsappLink } from "@/lib/data";
import { createInquiryAction } from "@/lib/actions/booking";
import AuthForm from "@/components/AuthForm";
export const dynamic = "force-dynamic";
export const metadata = { title: "Contact Us" };
export default async function ContactPage() {
  const s = await getSettings();
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="text-center font-display text-4xl">Contact Us</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-navy-900/70">{s.contactText}</p>
      <div className="mt-12 grid gap-10 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl bg-navy-900 p-6 text-white">
            <p className="font-display text-xl text-gold-300">Talk to us directly</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href={whatsappLink(s.whatsapp, "Hello Golden Dunes!")} target="_blank" rel="noreferrer" className="text-emerald-300 hover:text-emerald-200">{s.phone} — WhatsApp</a></li>
              {s.whatsapp2 && <li><a href={whatsappLink(s.whatsapp2, "Hello Golden Dunes!")} target="_blank" rel="noreferrer" className="text-emerald-300 hover:text-emerald-200">+{s.whatsapp2.replace(/[^0-9]/g, "")} — WhatsApp</a></li>}
              <li><a href={`mailto:${s.email}`} className="hover:text-gold-300">{s.email}</a></li>
              <li className="text-white/70">{s.address}</li>
            </ul>
          </div>
          <p className="text-sm text-navy-900/60">Prefer email? Use the inquiry form and we will reply within one working day.</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-900/5 lg:col-span-3">
          <h2 className="mb-5 font-display text-2xl">Send an Inquiry</h2>
          <AuthForm action={createInquiryAction} submitLabel="Send Inquiry">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label" htmlFor="name">Your name *</label><input id="name" name="name" required className="input" /></div>
              <div><label className="label" htmlFor="email">Email *</label><input id="email" name="email" type="email" required className="input" /></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label" htmlFor="phone">Phone / WhatsApp</label><input id="phone" name="phone" className="input" /></div>
              <div><label className="label" htmlFor="subject">Subject *</label><input id="subject" name="subject" required className="input" placeholder="e.g. Honeymoon in Petra" /></div>
            </div>
            <div><label className="label" htmlFor="message">Message *</label><textarea id="message" name="message" required rows={5} className="input" /></div>
          </AuthForm>
        </div>
      </div>
    </div>
  );
}
