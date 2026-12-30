import { getPackages } from "@/lib/data";
import { PackageCard, SectionTitle } from "@/components/Cards";
export const dynamic = "force-dynamic";
export const metadata = { title: "Packages", description: "Desert safari and travel packages with clear prices and inclusions." };
export default async function PackagesPage() {
  const packages = await getPackages();
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <SectionTitle eyebrow="Packages" title="Journeys, Ready to Book" sub="Pick one package or combine several in a single booking." />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {packages.map((p) => <PackageCard key={p.slug} p={p} />)}
      </div>
    </div>
  );
}
