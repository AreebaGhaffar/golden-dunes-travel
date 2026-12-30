import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ArticleForm from "@/components/ArticleForm";
import { AdminHeader } from "@/components/AdminBits";
export const dynamic = "force-dynamic";
export default async function EditArticle({ params }: { params: Promise<{ id: string }> }) {
  const a = await prisma.article.findUnique({ where: { id: Number((await params).id) } });
  if (!a) notFound();
  return <div><AdminHeader title={`Edit: ${a.title}`} /><ArticleForm a={a} /></div>;
}
