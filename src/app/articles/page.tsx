import Image from "next/image";
import Link from "next/link";
import { getArticles } from "@/lib/data";
import { SectionTitle } from "@/components/Cards";
export const dynamic = "force-dynamic";
export const metadata = { title: "Articles" };
export default async function ArticlesPage() {
  const articles = await getArticles();
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <SectionTitle eyebrow="Journal" title="Travel Articles & Guides" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <article key={a.slug} className="card">
            <Link href={`/articles/${a.slug}`}>
              <div className="relative h-48"><Image src={a.imageUrl} alt={a.title} fill className="object-cover" /></div>
              <div className="p-5">
                <p className="text-xs text-navy-900/50">{new Date(a.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {a.author}</p>
                <h3 className="mt-1 font-display text-xl">{a.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-navy-900/70">{a.excerpt}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-gold-600">Read more →</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
