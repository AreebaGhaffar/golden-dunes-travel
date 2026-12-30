import { saveDestinationAction } from "@/lib/actions/admin";
import { Field, TextArea, Check, FormCard } from "./AdminBits";
import ImageField from "./ImageField";

type D = { id?: number; name?: string; slug?: string; country?: string; shortDesc?: string; description?: string; imageUrl?: string; gallery?: unknown; featured?: boolean; active?: boolean; sortOrder?: number };

export default function DestinationForm({ d }: { d?: D }) {
  const gallery = Array.isArray(d?.gallery) ? (d.gallery as string[]).join("\n") : "";
  return (
    <FormCard action={saveDestinationAction} submit={d?.id ? "Save Changes" : "Create Destination"}>
      {d?.id && <input type="hidden" name="id" value={d.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name *" name="name" defaultValue={d?.name} required />
        <Field label="Country *" name="country" defaultValue={d?.country} required />
        <Field label="Slug (URL, blank = auto)" name="slug" defaultValue={d?.slug} />
        <Field label="Sort order" name="sortOrder" type="number" defaultValue={d?.sortOrder ?? 0} />
      </div>
      <TextArea label="Short description" name="shortDesc" defaultValue={d?.shortDesc} rows={2} />
      <TextArea label="Full description" name="description" defaultValue={d?.description} rows={6} />
      <ImageField name="imageUrl" label="Main image" defaultValue={d?.imageUrl} />
      <TextArea label="Gallery images" name="gallery" defaultValue={gallery} rows={3} hint="One image URL per line. Upload above first, then paste the URL here." />
      <div className="flex gap-6">
        <Check label="Featured" name="featured" defaultChecked={d?.featured} />
        <Check label="Active (visible on site)" name="active" defaultChecked={d?.active ?? true} />
      </div>
    </FormCard>
  );
}
