import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import PackageForm from "@/components/PackageForm";
import { AdminHeader } from "@/components/AdminBits";
export const dynamic = "force-dynamic";
export default async function EditPackage({ params }: { params: Promise<{ id: string }> }) {
  const [p, destinations] = await Promise.all([
    prisma.package.findUnique({ where: { id: Number((await params).id) } }),
    prisma.destination.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);
  if (!p) notFound();
  return <div><AdminHeader title={`Edit: ${p.title}`} /><PackageForm p={p} destinations={destinations} /></div>;
}
