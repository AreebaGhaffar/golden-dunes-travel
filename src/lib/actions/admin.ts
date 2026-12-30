"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "../prisma";
import { requireAdmin } from "../auth";
import { encryptSecret } from "../crypto";
import { slugify } from "../data";
import type { BookingStatus, InquiryStatus, Role } from "@prisma/client";

const s = (fd: FormData, k: string) => String(fd.get(k) || "").trim();
const n = (fd: FormData, k: string, fallback = 0) => { const v = Number(fd.get(k)); return isNaN(v) ? fallback : v; };
const b = (fd: FormData, k: string) => fd.get(k) === "on" || fd.get(k) === "true";
const lines = (fd: FormData, k: string) => s(fd, k).split("\n").map((x) => x.trim()).filter(Boolean);

function refresh() {
  for (const p of ["/", "/destinations", "/packages", "/gallery", "/articles", "/book", "/admin"]) revalidatePath(p);
}

// ---- Destinations ----
export async function saveDestinationAction(formData: FormData) {
  await requireAdmin();
  const id = n(formData, "id");
  const data = {
    name: s(formData, "name"), country: s(formData, "country"),
    slug: slugify(s(formData, "slug") || s(formData, "name")),
    shortDesc: s(formData, "shortDesc"), description: s(formData, "description"),
    imageUrl: s(formData, "imageUrl") || "/images/hero.svg",
    gallery: lines(formData, "gallery"), featured: b(formData, "featured"),
    active: b(formData, "active"), sortOrder: n(formData, "sortOrder"),
  };
  if (id) await prisma.destination.update({ where: { id }, data });
  else await prisma.destination.create({ data });
  refresh(); redirect("/admin/destinations");
}
export async function deleteDestinationAction(formData: FormData) {
  await requireAdmin();
  await prisma.destination.delete({ where: { id: n(formData, "id") } });
  refresh(); redirect("/admin/destinations");
}

// ---- Packages ----
export async function savePackageAction(formData: FormData) {
  await requireAdmin();
  const id = n(formData, "id");
  const destinationId = n(formData, "destinationId");
  const data = {
    title: s(formData, "title"),
    slug: slugify(s(formData, "slug") || s(formData, "title")),
    destinationId: destinationId || null,
    shortDesc: s(formData, "shortDesc"), description: s(formData, "description"),
    price: n(formData, "price"), currency: s(formData, "currency") || "USD",
    durationDays: n(formData, "durationDays", 1), durationNights: n(formData, "durationNights"),
    inclusions: s(formData, "inclusions"), exclusions: s(formData, "exclusions") || null,
    imageUrl: s(formData, "imageUrl") || "/images/hero.svg",
    gallery: lines(formData, "gallery"), featured: b(formData, "featured"),
    active: b(formData, "active"), sortOrder: n(formData, "sortOrder"),
  };
  if (id) await prisma.package.update({ where: { id }, data });
  else await prisma.package.create({ data });
  refresh(); redirect("/admin/packages");
}
export async function deletePackageAction(formData: FormData) {
  await requireAdmin();
  await prisma.package.delete({ where: { id: n(formData, "id") } });
  refresh(); redirect("/admin/packages");
}

// ---- Articles ----
export async function saveArticleAction(formData: FormData) {
  await requireAdmin();
  const id = n(formData, "id");
  const data = {
    title: s(formData, "title"), slug: slugify(s(formData, "slug") || s(formData, "title")),
    excerpt: s(formData, "excerpt"), content: s(formData, "content"),
    imageUrl: s(formData, "imageUrl") || "/images/hero.svg",
    author: s(formData, "author") || "Golden Dunes Team", published: b(formData, "published"),
  };
  if (id) await prisma.article.update({ where: { id }, data });
  else await prisma.article.create({ data });
  refresh(); redirect("/admin/articles");
}
export async function deleteArticleAction(formData: FormData) {
  await requireAdmin();
  await prisma.article.delete({ where: { id: n(formData, "id") } });
  refresh(); redirect("/admin/articles");
}

// ---- Gallery ----
export async function saveGalleryAction(formData: FormData) {
  await requireAdmin();
  const id = n(formData, "id");
  const data = {
    title: s(formData, "title"), imageUrl: s(formData, "imageUrl"),
    caption: s(formData, "caption") || null, sortOrder: n(formData, "sortOrder"), active: b(formData, "active"),
  };
  if (id) await prisma.galleryImage.update({ where: { id }, data });
  else await prisma.galleryImage.create({ data });
  refresh(); redirect("/admin/gallery");
}
export async function deleteGalleryAction(formData: FormData) {
  await requireAdmin();
  await prisma.galleryImage.delete({ where: { id: n(formData, "id") } });
  refresh(); redirect("/admin/gallery");
}

// ---- Bookings / Inquiries / Users ----
export async function updateBookingStatusAction(formData: FormData) {
  await requireAdmin();
  await prisma.booking.update({ where: { id: n(formData, "id") }, data: { status: s(formData, "status") as BookingStatus } });
  revalidatePath("/admin/bookings"); revalidatePath("/account");
  redirect("/admin/bookings");
}
export async function updateInquiryStatusAction(formData: FormData) {
  await requireAdmin();
  await prisma.inquiry.update({ where: { id: n(formData, "id") }, data: { status: s(formData, "status") as InquiryStatus } });
  redirect("/admin/inquiries");
}
export async function updateUserRoleAction(formData: FormData) {
  const admin = await requireAdmin();
  const id = n(formData, "id");
  if (id !== admin.userId) {
    await prisma.user.update({ where: { id }, data: { role: s(formData, "role") as Role } });
  }
  redirect("/admin/users");
}
export async function deleteUserAction(formData: FormData) {
  const admin = await requireAdmin();
  const id = n(formData, "id");
  if (id !== admin.userId) await prisma.user.delete({ where: { id } });
  redirect("/admin/users");
}

// ---- Settings ----
export async function saveSettingsAction(formData: FormData) {
  await requireAdmin();
  const geminiKey = s(formData, "geminiApiKey");
  const data: Record<string, unknown> = {
    siteName: s(formData, "siteName"), tagline: s(formData, "tagline"),
    logoUrl: s(formData, "logoUrl") || "/logo.jpg", bannerImage: s(formData, "bannerImage") || "/images/hero.svg",
    bannerHeading: s(formData, "bannerHeading"), bannerSubtext: s(formData, "bannerSubtext"),
    homeIntro: s(formData, "homeIntro"), aboutText: s(formData, "aboutText"), contactText: s(formData, "contactText"),
    email: s(formData, "email"), phone: s(formData, "phone"),
    whatsapp: s(formData, "whatsapp"), whatsapp2: s(formData, "whatsapp2") || null,
    address: s(formData, "address"), alertEmail: s(formData, "alertEmail") || null,
    facebookUrl: s(formData, "facebookUrl") || null, instagramUrl: s(formData, "instagramUrl") || null,
    twitterUrl: s(formData, "twitterUrl") || null,
  };
  if (geminiKey) data.geminiApiKeyEnc = encryptSecret(geminiKey);
  if (b(formData, "clearGeminiKey")) data.geminiApiKeyEnc = null;
  await prisma.siteSettings.upsert({ where: { id: 1 }, update: data, create: { id: 1, ...data } as never });
  refresh(); revalidatePath("/about"); revalidatePath("/contact");
  redirect("/admin/settings?saved=1");
}
