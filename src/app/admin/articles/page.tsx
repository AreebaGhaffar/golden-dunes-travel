import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteArticleAction } from "@/lib/actions/admin";
import { AdminHeader, DeleteButton } from "@/components/AdminBits";
export const dynamic = "force-dynamic";
export default async function AdminArticles() {
  const rows = await prisma.article.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminHeader title="Articles" newHref="/admin/articles/new" newLabel="+ Add Article" />
      <div className="mt-6 space-y-3">
        {rows.map((a) => (
          <div key={a.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy-900/5">
            <div className="min-w-0 flex-1">
              <p className="font-medium">{a.title}{!a.published ? " · Draft" : ""}</p>
              <p className="truncate text-sm text-navy-900/60">/{a.slug} · {a.author}</p>
            </div>
            <Link href={`/admin/articles/${a.id}`} className="text-sm font-medium text-gold-600 hover:underline">Edit</Link>
            <DeleteButton action={deleteArticleAction} id={a.id} />
          </div>
        ))}
        {rows.length === 0 && <p className="text-navy-900/60">No articles yet.</p>}
      </div>
    </div>
  );
}
