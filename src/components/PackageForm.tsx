import { savePackageAction } from "@/lib/actions/admin";
import { Field, TextArea, Check, FormCard } from "./AdminBits";
import ImageField from "./ImageField";

type P = { id?: number; title?: string; slug?: string; destinationId?: number | null; shortDesc?: string; description?: string; price?: unknown; currency?: string; durationDays?: number; durationNights?: number; inclusions?: string; exclusions?: string | null; imageUrl?: string; gallery?: unknown; featured?: boolean; active?: boolean; sortOrder?: number };

export default function PackageForm({ p, destinations }: { p?: P; destinations: { id: number; name: string }[] }) {
  const gallery = Array.isArray(p?.gallery) ? (p.gallery as string[]).join("\n") : "";
  return (
    <FormCard action={savePackageAction} submit={p?.id ? "Save Changes" : "Create Package"}>
      {p?.id && <input type="hidden" name="id" value={p.id} />}
      <Field label="Title *" name="title" defaultValue={p?.title} required />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Slug (URL, blank = auto)" name="slug" defaultValue={p?.slug} />
        <div>
          <label className="label" htmlFor="destinationId">Destination</label>
          <select id="destinationId" name="destinationId" defaultValue={p?.destinationId ?? ""} className="input">
            <option value="">— None —</option>
            {destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <Field label="Price per person *" name="price" type="number" defaultValue={p?.price ? Number(p.price) : ""} required />
        <Field label="Currency" name="currency" defaultValue={p?.currency || "USD"} />
        <Field label="Duration (days)" name="durationDays" type="number" defaultValue={p?.durationDays ?? 1} />
        <Field label="Duration (nights)" name="durationNights" type="number" defaultValue={p?.durationNights ?? 0} />
        <Field label="Sort order" name="sortOrder" type="number" defaultValue={p?.sortOrder ?? 0} />
      </div>
      <TextArea label="Short description" name="shortDesc" defaultValue={p?.shortDesc} rows={2} />
      <TextArea label="Full description" name="description" defaultValue={p?.description} rows={6} />
      <TextArea label="Inclusions" name="inclusions" defaultValue={p?.inclusions} rows={5} hint="One inclusion per line." />
      <TextArea label="Exclusions (optional)" name="exclusions" defaultValue={p?.exclusions || ""} rows={3} hint="One exclusion per line." />
      <ImageField name="imageUrl" label="Main image" defaultValue={p?.imageUrl} />
      <TextArea label="Gallery images" name="gallery" defaultValue={gallery} rows={3} hint="One image URL per line." />
      <div className="flex gap-6">
        <Check label="Featured" name="featured" defaultChecked={p?.featured} />
        <Check label="Active (visible on site)" name="active" defaultChecked={p?.active ?? true} />
      </div>
    </FormCard>
  );
}
