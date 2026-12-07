"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { BlogPost } from "@/lib/blog";

export function BlogListing({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(9);

  const categories = useMemo(() => Array.from(new Set(posts.map((post) => post.category))), [posts]);
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "all" || post.category === category;
      const matchesSearch = !normalized || [
        post.title,
        post.excerpt,
        post.primaryKeyword,
        ...post.secondaryKeywords,
      ].some((value) => value.toLowerCase().includes(normalized));
      return matchesCategory && matchesSearch;
    });
  }, [posts, query, category]);

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-[1fr_220px]">
        <label className="sr-only" htmlFor="blog-search">Search travel guides</label>
        <input
          id="blog-search"
          value={query}
          onChange={(event) => { setQuery(event.target.value); setVisibleCount(9); }}
          placeholder="Search guides, destinations or trip planning"
          className="h-12 rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none transition focus:border-[#b91c1c] focus:ring-2 focus:ring-red-100"
        />
        <label className="sr-only" htmlFor="blog-category">Filter by category</label>
        <select
          id="blog-category"
          value={category}
          onChange={(event) => { setCategory(event.target.value); setVisibleCount(9); }}
          className="h-12 rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none transition focus:border-[#b91c1c]"
        >
          <option value="all">All categories</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>

      <p className="mt-5 text-sm text-slate-500" role="status">{filtered.length} travel guides found</p>
      <div className="mt-5 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.slice(0, visibleCount).map((post) => (
          <article key={post.id} className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="relative h-48 bg-slate-100">
                <Image src={post.image} alt={post.imageAlt} fill sizes="(max-width:768px) 100vw, (max-width:1280px) 50vw, 33vw" className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b91c1c]">{post.category}</p>
                <h2 className="mt-2 text-xl font-semibold leading-snug text-slate-900">{post.title}</h2>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
                <div className="mt-5 flex items-center justify-between text-xs text-slate-500"><span>{post.readTime}</span><span>{post.updatedAt}</span></div>
              </div>
            </Link>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <p className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">No guides match this search. Try another destination or category.</p>}
      {visibleCount < filtered.length && (
        <div className="mt-9 text-center">
          <button type="button" onClick={() => setVisibleCount((count) => count + 9)} className="rounded-full border border-[#b91c1c] px-6 py-3 text-sm font-semibold text-[#b91c1c] transition hover:bg-[#b91c1c] hover:text-white">
            Load more guides
          </button>
        </div>
      )}
    </>
  );
}
