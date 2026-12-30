"use client";
import { useState } from "react";

export default function ImageField({ name, label, defaultValue }: { name: string; label: string; defaultValue?: string }) {
  const [url, setUrl] = useState(defaultValue || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true); setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setUrl(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally { setBusy(false); }
  }
  return (
    <div>
      <label className="label">{label}</label>
      <div className="flex flex-wrap items-center gap-3">
        <input name={name} value={url} onChange={(e) => setUrl(e.target.value)} className="input flex-1" placeholder="/images/hero.svg or https://…" />
        <label className="btn-navy cursor-pointer !px-4 !py-2.5">
          {busy ? "Uploading…" : "Upload"}
          <input type="file" accept="image/*" className="hidden" onChange={onFile} />
        </label>
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="Preview" className="mt-2 h-24 w-40 rounded-lg object-cover ring-1 ring-navy-900/10" />
      )}
    </div>
  );
}
