import type { MetadataRoute } from "next";
import { getDestinations, getPackages, getArticles } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const [destinations, packages, articles] = await Promise.all([getDestinations(), getPackages(), getArticles()]);
  const staticPages = ["", "/about", "/destinations", "/packages", "/gallery", "/articles", "/contact"].map((p) => ({
    url: `${base}${p}`, lastModified: new Date(),
  }));
  return [
    ...staticPages,
    ...destinations.map((d) => ({ url: `${base}/destinations/${d.slug}`, lastModified: new Date() })),
    ...packages.map((p) => ({ url: `${base}/packages/${p.slug}`, lastModified: new Date() })),
    ...articles.map((a) => ({ url: `${base}/articles/${a.slug}`, lastModified: new Date() })),
  ];
}
