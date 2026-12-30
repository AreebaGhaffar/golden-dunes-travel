import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle } from "@/lib/data";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = await getArticle((await params).slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}
export default async function ArticleDetail({ params }: { params: Promise<{ slug: string }> }) {
  const a = await getArticle((await params).slug);
  if (!a) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm text-navy-900/50">{new Date(a.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {a.author}</p>
      <h1 className="mt-2 font-display text-4xl leading-tight">{a.title}</h1>
      <div className="relative mt-8 h-80 overflow-hidden rounded-3xl"><Image src={a.imageUrl} alt={a.title} fill className="object-cover" /></div>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-navy-900/85">
        {a.content.split("\n").filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <Link href="/articles" className="btn-navy mt-10">← All Articles</Link>
    </article>
  );
}
