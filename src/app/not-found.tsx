import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Page not found</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-900">This destination could not be found.</h1>
      <p className="mt-4 text-slate-600">The page may have moved or the link might be outdated.</p>
      <Link href="/" className="mt-6 inline-flex rounded-full bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white">
        Back to home
      </Link>
    </div>
  );
}
