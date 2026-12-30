"use client";

import { useMemo, useState } from "react";
import TemplateCard from "@/components/sections/TemplateCard";
import { templateCategories, type Template } from "@/content/templates";

type Sort = "featured" | "price-asc" | "price-desc" | "name";

/** Shop grid with category filters, search and sort. All client-side,
    keyboard accessible, 44px targets, reduced-motion safe via CSS. */
export default function TemplatesShop({ items }: { items: Template[] }) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = items.filter(
      (t) =>
        (category === "All" || t.category === category) &&
        (q.length === 0 ||
          `${t.name} ${t.tagline} ${t.category} ${t.inside.join(" ")}`.toLowerCase().includes(q)),
    );
    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else sorted.sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
    return sorted;
  }, [items, category, query, sort]);

  const pill = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-full border px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] transition-[color,border-color,background-color,scale] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] active:scale-[0.98] motion-reduce:active:scale-100 ${
      active ? "border-ink bg-ink text-paper" : "border-line text-ash hover:border-stone/60 hover:text-ink"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-6 border-y border-line py-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter templates by category">
          {templateCategories.map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={pill(category === c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="sr-only" htmlFor="template-search">Search templates</label>
          <input
            id="template-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search templates"
            className="min-h-11 w-full rounded-full border border-line bg-bone px-5 py-2.5 text-sm text-ink placeholder:text-stone focus:border-stone/60 focus:outline-none sm:w-56"
          />
          <label className="sr-only" htmlFor="template-sort">Sort templates</label>
          <select
            id="template-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="min-h-11 rounded-full border border-line bg-bone px-5 py-2.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ash focus:border-stone/60 focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>
      </div>

      <p className="mt-8 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone" aria-live="polite">
        {visible.length} {visible.length === 1 ? "template" : "templates"}
        {category !== "All" ? ` · ${category}` : ""}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((t) => (
            <li key={t.slug}>
              <TemplateCard template={t} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 border border-line bg-bone/40 px-6 py-16 text-center">
          <p className="font-display text-2xl">Nothing matches that yet.</p>
          <p className="mono-note mx-auto mt-3 max-w-md">
            Try another category or search, or ask us to build the template you need.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className={`${pill(false)} mt-6`}
          >
            Show all templates
          </button>
        </div>
      )}
    </div>
  );
}
