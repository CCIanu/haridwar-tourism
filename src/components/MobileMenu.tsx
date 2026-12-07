"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationLinks } from "@/lib/data";

export function MobileMenu() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2 md:hidden" aria-label="Mobile menu">
      {navigationLinks.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`rounded-lg px-3 py-2 text-sm font-medium ${
            pathname === item.href ? "bg-[#fff1f2] text-[#b91c1c]" : "text-slate-700"
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
