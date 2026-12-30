import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { seedDestinations, seedPackages, seedGallery, seedArticles, defaultSettings } from "../src/lib/seed-data";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@goldendunes.travel";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "ADMIN" },
    create: { name: "Golden Dunes Admin", email: adminEmail, passwordHash: await bcrypt.hash(adminPassword, 10), role: "ADMIN" },
  });

  const destBySlug: Record<string, number> = {};
  for (const d of seedDestinations) {
    const row = await prisma.destination.upsert({
      where: { slug: d.slug },
      update: {},
      create: { ...d, gallery: [d.imageUrl] },
    });
    destBySlug[d.slug] = row.id;
  }
  for (const p of seedPackages) {
    const { destinationSlug, ...rest } = p;
    await prisma.package.upsert({
      where: { slug: p.slug },
      update: {},
      create: { ...rest, destinationId: destBySlug[destinationSlug] ?? null, gallery: [p.imageUrl] },
    });
  }
  for (const g of seedGallery) {
    const exists = await prisma.galleryImage.findFirst({ where: { title: g.title } });
    if (!exists) await prisma.galleryImage.create({ data: g });
  }
  for (const a of seedArticles) {
    await prisma.article.upsert({ where: { slug: a.slug }, update: {}, create: a });
  }
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, ...defaultSettings, alertEmail: process.env.ADMIN_EMAIL || defaultSettings.email },
  });
  console.log(`Seed complete. Admin: ${adminEmail}`);
}

main().finally(() => prisma.$disconnect());
