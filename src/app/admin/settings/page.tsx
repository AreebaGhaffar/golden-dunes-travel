import { prisma } from "@/lib/prisma";
import { defaultSettings } from "@/lib/seed-data";
import { decryptSecret, maskSecret } from "@/lib/crypto";
import { saveSettingsAction } from "@/lib/actions/admin";
import { AdminHeader, Field, TextArea, Check } from "@/components/AdminBits";
import ImageField from "@/components/ImageField";
export const dynamic = "force-dynamic";

export default async function AdminSettings({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  const row = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  const s = { ...defaultSettings, ...(row || {}) };
  const geminiMasked = row?.geminiApiKeyEnc ? maskSecret(decryptSecret(row.geminiApiKeyEnc)) : (process.env.GEMINI_API_KEY ? "Set via .env" : "Not set");
  return (
    <div>
      <AdminHeader title="Site Settings" />
      {saved && <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800 ring-1 ring-emerald-200">Settings saved.</p>}
      <form action={saveSettingsAction} className="mt-6 space-y-8">
        <section className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-900/5">
          <h2 className="font-display text-xl">Brand & Banner</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Site name" name="siteName" defaultValue={s.siteName} />
            <Field label="Tagline" name="tagline" defaultValue={s.tagline} />
            <Field label="Banner heading" name="bannerHeading" defaultValue={s.bannerHeading} />
            <Field label="Banner subtext" name="bannerSubtext" defaultValue={s.bannerSubtext} />
          </div>
          <ImageField name="logoUrl" label="Logo" defaultValue={s.logoUrl} />
          <ImageField name="bannerImage" label="Home banner image" defaultValue={s.bannerImage} />
        </section>
        <section className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-900/5">
          <h2 className="font-display text-xl">Page Texts</h2>
          <TextArea label="Home intro" name="homeIntro" defaultValue={s.homeIntro} rows={3} />
          <TextArea label="About page text" name="aboutText" defaultValue={s.aboutText} rows={6} hint="Blank line between paragraphs." />
          <TextArea label="Contact page text" name="contactText" defaultValue={s.contactText} rows={3} />
        </section>
        <section className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy-900/5">
          <h2 className="font-display text-xl">Contact & WhatsApp</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Contact email" name="email" defaultValue={s.email} />
            <Field label="Phone (display)" name="phone" defaultValue={s.phone} />
            <Field label="WhatsApp number (with country code, digits only)" name="whatsapp" defaultValue={s.whatsapp} placeholder="971500000000" />
            <Field label="Second WhatsApp (optional)" name="whatsapp2" defaultValue={s.whatsapp2 || ""} />
            <Field label="Address" name="address" defaultValue={s.address} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Facebook URL" name="facebookUrl" defaultValue={s.facebookUrl || ""} />
            <Field label="Instagram URL" name="instagramUrl" defaultValue={s.instagramUrl || ""} />
            <Field label="Twitter / X URL" name="twitterUrl" defaultValue={s.twitterUrl || ""} />
          </div>
        </section>
        <section className="space-y-5 rounded-2xl bg-navy-900 p-6 text-white shadow-sm">
          <h2 className="font-display text-xl text-gold-300">Booking Alerts & Gemini AI</h2>
          <p className="text-sm text-white/75">
            Every new booking emails the alert address below with the customer name, phone, destinations, packages, date and travellers.
            If a Gemini API key is set, Google Gemini adds a short AI summary to that email. Without a key, the email is still sent with full details.
            The key is stored encrypted in the database and never shown again.
          </p>
          <div>
            <label className="label !text-gold-300" htmlFor="alertEmail">Booking alert email</label>
            <input id="alertEmail" name="alertEmail" type="email" defaultValue={s.alertEmail || ""} className="input" placeholder="bookings@youragency.com" />
          </div>
          <div>
            <label className="label !text-gold-300" htmlFor="geminiApiKey">Gemini API key (current: {geminiMasked})</label>
            <input id="geminiApiKey" name="geminiApiKey" type="password" autoComplete="off" className="input" placeholder="Paste a new key to replace the current one" />
            <p className="mt-1 text-xs text-white/60">Leave blank to keep the current key. Get a free key at aistudio.google.com.</p>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" name="clearGeminiKey" className="h-4 w-4 accent-[#d4af5f]" /> Remove saved Gemini key
          </label>
        </section>
        <button className="btn-gold">Save All Settings</button>
      </form>
    </div>
  );
}
