import Image from "next/image";
import { getSettings } from "@/lib/data";
export default async function AuthShell({ title, children }: { title: string; children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-navy-900/5">
        <Image src={s.logoUrl} alt={s.siteName} width={80} height={80} className="mx-auto rounded-full object-cover ring-2 ring-gold-500/50" />
        <h1 className="mt-4 text-center font-display text-3xl">{title}</h1>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
