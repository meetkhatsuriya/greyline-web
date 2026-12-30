"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { portfolio, portfolioCategories } from "@/content/portfolio";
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
            className={`rounded-full border px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] transition-colors duration-500 ${filter === c ? "border-ink bg-ink text-paper" : "border-line text-mute hover:border-stone hover:text-ink"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="grid gap-x-6 gap-y-8 md:grid-cols-2 md:gap-y-14">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p, i) => (
            <motion.li key={p.slug} layout={!reduce} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className={i % 2 === 1 ? "md:mt-16" : ""}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                data-track="portfolio_click"
                data-track-label={p.slug}
                aria-label={`${p.name}: visit live website (opens in a new tab)`}
                className="group flex h-full flex-col rounded-[21px] border border-line bg-bone p-4 transition-[background-color,border-color,transform] duration-500 hover:-translate-y-1 hover:border-stone/40 hover:bg-graphite focus-visible:-translate-y-1 focus-visible:border-stone/60 motion-reduce:transition-colors motion-reduce:hover:translate-y-0"
              >
                <BrowserFrame item={p} />
                <div className="mt-6 flex flex-1 flex-col justify-end gap-4 px-2 pb-2">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[2rem] leading-tight">
                      <span className="link-underline">{p.name}</span>
                    </h3>
                    <span
                      aria-hidden
                      className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ash transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-paper group-focus-visible:rotate-45 group-focus-visible:border-ink group-focus-visible:bg-ink group-focus-visible:text-paper motion-reduce:transition-none"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-mute">{p.sells}</p>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.12em]">
                    <span className="rounded-full border border-line px-3 py-1 text-ash">{p.platform ?? "Website"}</span>
                    <span className="rounded-full border border-line px-3 py-1 text-stone">{p.category}</span>
                    <span className="px-1 text-stone">{p.location}</span>
                  </div>
                </div>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
