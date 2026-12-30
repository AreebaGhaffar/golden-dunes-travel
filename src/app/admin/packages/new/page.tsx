import { prisma } from "@/lib/prisma";
import PackageForm from "@/components/PackageForm";
import { AdminHeader } from "@/components/AdminBits";
export const dynamic = "force-dynamic";
export default async function NewPackage() {
  const destinations = await prisma.destination.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } });
  return <div><AdminHeader title="Add Package" /><PackageForm destinations={destinations} /></div>;
}
