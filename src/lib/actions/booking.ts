"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "../prisma";
import { requireUser } from "../auth";
import { sendBookingAlert } from "../mail";
import type { FormState } from "./auth";

export async function createBookingAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const session = await requireUser();
  const destinationIds = formData.getAll("destinationIds").map(Number).filter(Boolean);
  const packageIds = formData.getAll("packageIds").map(Number).filter(Boolean);
  const parsed = z.object({
    customerName: z.string().min(2, "Please enter your name"),
    customerPhone: z.string().min(6, "Please enter a valid phone / WhatsApp number"),
    travelDate: z.string().min(1, "Please choose a travel date"),
    travellers: z.coerce.number().int().min(1).max(100),
    notes: z.string().optional(),
  }).safeParse({
    customerName: formData.get("customerName"), customerPhone: formData.get("customerPhone"),
    travelDate: formData.get("travelDate"), travellers: formData.get("travellers"),
    notes: formData.get("notes") || undefined,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if (!destinationIds.length && !packageIds.length) return { error: "Please select at least one destination or package." };
  const travelDate = new Date(parsed.data.travelDate);
  if (isNaN(travelDate.getTime()) || travelDate < new Date(new Date().toDateString())) {
    return { error: "Please choose a future travel date." };
  }

  const [destinations, packages] = await Promise.all([
    prisma.destination.findMany({ where: { id: { in: destinationIds }, active: true } }),
    prisma.package.findMany({ where: { id: { in: packageIds }, active: true } }),
  ]);
  if (!destinations.length && !packages.length) return { error: "Selected items are no longer available." };

  const items = [
    ...destinations.map((d) => ({ destinationId: d.id, packageId: null, title: d.name, kind: "DESTINATION", price: 0 })),
    ...packages.map((p) => ({ destinationId: null, packageId: p.id, title: p.title, kind: "PACKAGE", price: Number(p.price) })),
  ];
  const totalEstimate = items.reduce((sum, i) => sum + i.price, 0) * parsed.data.travellers;
  const reference = `GD-${Date.now().toString(36).toUpperCase()}`;

  const booking = await prisma.booking.create({
    data: {
      reference, userId: session.userId,
      customerName: parsed.data.customerName, customerEmail: session.email,
      customerPhone: parsed.data.customerPhone, travelDate,
      travellers: parsed.data.travellers, notes: parsed.data.notes || null,
      totalEstimate, items: { create: items },
    },
    include: { items: true },
  });

  try {
    const summary = await sendBookingAlert({ ...booking, totalEstimate, items: booking.items });
    if (summary) await prisma.booking.update({ where: { id: booking.id }, data: { aiSummary: summary } });
  } catch (err) {
    console.error("[BOOKING ALERT] failed, booking still saved:", err);
  }
  revalidatePath("/account");
  redirect(`/account?booked=${reference}`);
}

export async function createInquiryAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = z.object({
    name: z.string().min(2, "Please enter your name"),
    email: z.string().email("Please enter a valid email"),
    phone: z.string().optional(),
    subject: z.string().min(3, "Please add a subject"),
    message: z.string().min(10, "Please write a little more detail"),
  }).safeParse({
    name: formData.get("name"), email: formData.get("email"), phone: formData.get("phone") || undefined,
    subject: formData.get("subject"), message: formData.get("message"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  await prisma.inquiry.create({ data: { ...parsed.data, phone: parsed.data.phone || null } });
  return { success: "Thank you! Your inquiry has been sent. We reply within one working day." };
}
