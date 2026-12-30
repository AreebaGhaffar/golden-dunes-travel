import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-display text-6xl text-gold-500">404</p>
      <h1 className="mt-4 font-display text-3xl">Lost in the dunes</h1>
      <p className="mt-3 text-navy-900/70">This page does not exist. Let us guide you back.</p>
      <Link href="/" className="btn-gold mt-6">Back to Home</Link>
    </div>
  );
}
