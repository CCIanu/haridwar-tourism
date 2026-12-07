import Link from "next/link";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="mx-auto max-w-7xl px-4 pt-8 text-sm text-slate-500 sm:px-6 lg:px-8" aria-label="Breadcrumb">
      <div className="flex flex-wrap items-center gap-2">
        <Link href="/" className="text-slate-600 hover:text-[#b91c1c]">Home</Link>
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span>/</span>
            {item.href ? (
              <Link href={item.href} className="hover:text-[#b91c1c]">{item.label}</Link>
            ) : (
              <span className="text-slate-700">{item.label}</span>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
