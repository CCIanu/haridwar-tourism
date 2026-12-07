import type { FAQItem } from "@/lib/data";

export function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.question} className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" open={item.question === items[0]?.question}>
          <summary className="cursor-pointer list-none text-left text-base font-semibold text-slate-900">
            {item.question}
          </summary>
          <div className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
