import { getDestinations } from "@/lib/data";
import { DestinationCard, SectionTitle } from "@/components/Cards";
export const dynamic = "force-dynamic";
export const metadata = { title: "Destinations", description: "Explore desert destinations across Arabia and North Africa." };
export default async function DestinationsPage() {
  const destinations = await getDestinations();
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <SectionTitle eyebrow="Destinations" title="Where Will the Sand Take You?" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((d) => <DestinationCard key={d.slug} d={d} />)}
      </div>
    </div>
  );
}
