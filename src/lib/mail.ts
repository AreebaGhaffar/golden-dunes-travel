import nodemailer from "nodemailer";
import { prisma } from "./prisma";
import { decryptSecret } from "./crypto";

export async function sendEmail(opts: { to: string; subject: string; text: string; html?: string }): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  if (!host) {
    console.log(`\n[EMAIL - SMTP not configured, logging instead]\nTo: ${opts.to}\nSubject: ${opts.subject}\n${opts.text}\n`);
    return false;
  }
  try {
    const transporter = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT || 587) === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM || "Golden Dunes Travel <no-reply@goldendunes.travel>",
      to: opts.to,
      subject: opts.subject,
      text: opts.text,
      html: opts.html || `<pre style="font-family:sans-serif;white-space:pre-wrap">${opts.text.replace(/</g, "&lt;")}</pre>`,
    });
    return true;
  } catch (err) {
    console.error("[EMAIL] Failed to send:", err);
    return false;
  }
}

export async function geminiSummary(prompt: string): Promise<string | null> {
  let apiKey = process.env.GEMINI_API_KEY || "";
  if (!apiKey) {
    try {
      const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
      if (settings?.geminiApiKeyEnc) apiKey = decryptSecret(settings.geminiApiKeyEnc) || "";
    } catch {}
  }
  if (!apiKey) return null;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        signal: AbortSignal.timeout(15000),
      }
    );
    if (!res.ok) {
      console.error("[GEMINI] API error", res.status);
      return null;
    }
    const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    return data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim() || null;
  } catch (err) {
    console.error("[GEMINI] Failed:", err);
    return null;
  }
}

export type BookingAlert = {
  reference: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  travelDate: Date;
  travellers: number;
  notes?: string | null;
  totalEstimate: number;
  currency: string;
  items: { title: string; kind: string }[];
};

/** Sends the booking alert email (with Gemini summary when available). Never throws. */
export async function sendBookingAlert(booking: BookingAlert): Promise<string | null> {
  const destinations = booking.items.filter((i) => i.kind === "DESTINATION").map((i) => i.title);
  const packages = booking.items.filter((i) => i.kind === "PACKAGE").map((i) => i.title);
  const details = [
    `New booking ${booking.reference}`,
    `Customer: ${booking.customerName}`,
    `Email: ${booking.customerEmail}`,
    `Phone: ${booking.customerPhone}`,
    `Destinations: ${destinations.join(", ") || "-"}`,
    `Packages: ${packages.join(", ") || "-"}`,
    `Travel date: ${booking.travelDate.toISOString().slice(0, 10)}`,
    `Travellers: ${booking.travellers}`,
    `Estimated total: ${booking.currency} ${booking.totalEstimate.toLocaleString()}`,
    booking.notes ? `Notes: ${booking.notes}` : "",
  ].filter(Boolean).join("\n");

  const summary = await geminiSummary(
    `Write a short, clear summary (3-4 sentences) of this travel booking for the agency admin. Mention who booked, where they want to go, when, how many travellers, and anything the admin should do next. Booking details:\n${details}`
  );

  let alertEmail = process.env.ADMIN_EMAIL || "admin@goldendunes.travel";
  try {
    const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    if (settings?.alertEmail) alertEmail = settings.alertEmail;
  } catch {}

  const body = `${summary ? `AI Summary:\n${summary}\n\n` : ""}Booking details:\n${details}\n\nManage this booking in the admin panel.`;
  await sendEmail({ to: alertEmail, subject: `New booking ${booking.reference} - ${booking.customerName}`, text: body });
  return summary;
}
