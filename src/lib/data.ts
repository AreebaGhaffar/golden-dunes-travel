import { prisma } from "./prisma";
import { seedDestinations, seedPackages, seedGallery, seedArticles, defaultSettings } from "./seed-data";

export type Settings = typeof defaultSettings & { geminiApiKeyEnc?: string | null };

export async function getSettings(): Promise<Settings> {
  try {
    const row = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    if (row) return { ...defaultSettings, ...row } as Settings;
  } catch { /* DB not ready yet: use defaults so public pages still render */ }
  return { ...defaultSettings };
}

export async function getDestinations() {
  try {
    const rows = await prisma.destination.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { id: "asc" }] });
    if (rows.length) return rows;
  } catch {}
  return seedDestinations.map((d, i) => ({ id: i + 1, ...d, gallery: [d.imageUrl], active: true }));
}

export async function getDestination(slug: string) {
  try {
    const row = await prisma.destination.findUnique({ where: { slug }, include: { packages: { where: { active: true }, orderBy: { sortOrder: "asc" } } } });
    if (row) return row;
  } catch {}
  const d = seedDestinations.find((x) => x.slug === slug);
  if (!d) return null;
  return { id: 0, ...d, gallery: [d.imageUrl], active: true, packages: seedPackages.filter((p) => p.destinationSlug === slug).map((p, i) => ({ id: i + 1, ...p, price: p.price as unknown as never, currency: "USD", durationNights: p.durationNights, exclusions: null, gallery: [p.imageUrl], active: true })) };
}

export async function getPackages() {
  try {
    const rows = await prisma.package.findMany({ where: { active: true }, include: { destination: true }, orderBy: [{ sortOrder: "asc" }, { id: "asc" }] });
    if (rows.length) return rows;
  } catch {}
  return seedPackages.map((p, i) => ({ id: i + 1, ...p, currency: "USD", exclusions: null, gallery: [p.imageUrl], active: true, destination: seedDestinations.find((d) => d.slug === p.destinationSlug) ?? null }));
}

export async function getPackage(slug: string) {
  try {
    const row = await prisma.package.findUnique({ where: { slug }, include: { destination: true } });
    if (row) return row;
  } catch {}
  const p = seedPackages.find((x) => x.slug === slug);
  if (!p) return null;
  return { id: 0, ...p, currency: "USD", exclusions: null, gallery: [p.imageUrl], active: true, destination: seedDestinations.find((d) => d.slug === p.destinationSlug) ?? null };
}

export async function getGallery() {
  try {
    const rows = await prisma.galleryImage.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } });
    if (rows.length) return rows;
  } catch {}
  return seedGallery.map((g, i) => ({ id: i + 1, ...g, active: true }));
}

export async function getArticles() {
  try {
    const rows = await prisma.article.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } });
    if (rows.length) return rows;
  } catch {}
  return seedArticles.map((a, i) => ({ id: i + 1, ...a, author: "Golden Dunes Team", published: true, createdAt: new Date() }));
}

export async function getArticle(slug: string) {
  try {
    const row = await prisma.article.findUnique({ where: { slug } });
    if (row) return row;
  } catch {}
  const a = seedArticles.find((x) => x.slug === slug);
  return a ? { id: 0, ...a, author: "Golden Dunes Team", published: true, createdAt: new Date() } : null;
}

export function money(amount: number | string | { toString(): string }, currency = "USD") {
  const n = Number(amount);
  return `${currency === "USD" ? "$" : currency + " "}${n.toLocaleString("en-US", { maximumFractionDigits: n % 1 ? 2 : 0 })}`;
}

export function whatsappLink(number: string, text?: string) {
  const digits = number.replace(/[^0-9]/g, "");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function slugify(text: string) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
