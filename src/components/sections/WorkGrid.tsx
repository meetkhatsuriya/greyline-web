"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { portfolio, portfolioCategories } from "@/content/portfolio";
import Link from "next/link";
import BrowserFrame from "@/components/visuals/BrowserFrame";
import { ArrowUpRight } from "lucide-react";

export default function WorkGrid() {
  const [filter, setFilter] = useState("All");
  const reduce = useReducedMotion();
  const list = useMemo(() => (filter === "All" ? portfolio : portfolio.filter((p) => p.category === filter)), [filter]);

  return (
    <div>
      <div role="toolbar" aria-label="Filter projects by category" className="mb-12 flex flex-wrap justify-center gap-2">
        {["All", ...portfolioCategories].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] transition-[color,border-color,background-color,scale] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] active:scale-[0.98] active:duration-[140ms] ${filter === c ? "border-ink bg-ink text-paper" : "border-line text-mute hover:border-stone hover:text-ink"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 md:gap-y-14">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p, i) => (
            <motion.li key={p.slug} layout={!reduce} initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduce ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }} className={`min-w-0 ${i % 2 === 1 ? "md:mt-16" : ""}`}>
              <article className="group flex h-full flex-col rounded-[21px] border border-line bg-bone p-4 transition-[background-color,border-color,translate] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 hover:border-stone/40 hover:bg-graphite focus-within:-translate-y-1 focus-within:border-stone/60 motion-reduce:transition-colors motion-reduce:hover:translate-y-0">
                <Link href={`/work/${p.slug}`} data-cursor="view" data-track="portfolio_click" data-track-label={p.slug} aria-label={`${p.name}: view project profile`} className="block">
                  <BrowserFrame item={p} />
                </Link>
                <div className="mt-6 flex flex-1 flex-col justify-end gap-4 px-2 pb-2">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[clamp(1.6rem,1.3rem+1.2vw,2rem)] leading-tight">
                      <Link href={`/work/${p.slug}`} className="link-underline">{p.name}</Link>
                    </h3>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="portfolio_click"
                      data-track-label={p.slug}
                      aria-label={`${p.name}: visit live website (opens in a new tab)`}
                      className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ash transition-[rotate,background-color,color,border-color] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] hover:rotate-45 hover:border-ink hover:bg-ink hover:text-paper focus-visible:rotate-45 focus-visible:border-ink focus-visible:bg-ink focus-visible:text-paper motion-reduce:transition-none"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  </div>
                  <p className="text-sm leading-relaxed text-mute">{p.sells}</p>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.12em]">
                    <span className="rounded-full border border-line px-3 py-1 text-ash">{p.platform ?? "Website"}</span>
                    <span className="rounded-full border border-line px-3 py-1 text-stone">{p.category}</span>
                    <span className="px-1 text-stone">{p.location}</span>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
