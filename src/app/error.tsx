"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Something went wrong</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">We could not load this page.</h1>
      <p className="mt-4 text-slate-600">Please refresh or try again in a moment.</p>
      <button type="button" onClick={() => reset()} className="mt-6 rounded-full bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white">
        Try again
      </button>
    </div>
  );
}
