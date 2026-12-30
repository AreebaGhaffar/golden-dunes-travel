import { saveArticleAction } from "@/lib/actions/admin";
import { Field, TextArea, Check, FormCard } from "./AdminBits";
import ImageField from "./ImageField";
type A = { id?: number; title?: string; slug?: string; excerpt?: string; content?: string; imageUrl?: string; author?: string; published?: boolean };
export default function ArticleForm({ a }: { a?: A }) {
  return (
    <FormCard action={saveArticleAction} submit={a?.id ? "Save Changes" : "Create Article"}>
      {a?.id && <input type="hidden" name="id" value={a.id} />}
      <Field label="Title *" name="title" defaultValue={a?.title} required />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Slug (URL, blank = auto)" name="slug" defaultValue={a?.slug} />
        <Field label="Author" name="author" defaultValue={a?.author || "Golden Dunes Team"} />
      </div>
      <TextArea label="Excerpt" name="excerpt" defaultValue={a?.excerpt} rows={2} />
      <TextArea label="Content" name="content" defaultValue={a?.content} rows={12} hint="Blank line between paragraphs." />
      <ImageField name="imageUrl" label="Cover image" defaultValue={a?.imageUrl} />
      <Check label="Published (visible on site)" name="published" defaultChecked={a?.published ?? true} />
    </FormCard>
  );
}
