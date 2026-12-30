import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import DestinationForm from "@/components/DestinationForm";
import { AdminHeader } from "@/components/AdminBits";
export const dynamic = "force-dynamic";
export default async function EditDestination({ params }: { params: Promise<{ id: string }> }) {
  const d = await prisma.destination.findUnique({ where: { id: Number((await params).id) } });
  if (!d) notFound();
  return <div><AdminHeader title={`Edit: ${d.name}`} /><DestinationForm d={d} /></div>;
}
