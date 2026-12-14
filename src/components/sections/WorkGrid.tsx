"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { portfolio, portfolioCategories } from "@/content/portfolio";
import BrowserFrame from "@/components/visuals/BrowserFrame";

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
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${filter === c ? "border-ink bg-ink text-paper" : "border-line text-mute hover:border-ink hover:text-ink"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="grid gap-x-6 gap-y-8 md:grid-cols-2">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p) => (
            <motion.li key={p.slug} layout={!reduce} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                data-track="portfolio_click"
                data-track-label={p.slug}
                aria-label={`${p.name}: visit live website (opens in a new tab)`}
                className="group flex h-full flex-col rounded-[21px] bg-[#17181a] p-4 transition-colors duration-500 hover:bg-[#1d1e21]"
              >
                <BrowserFrame item={p} />
                <div className="mt-6 flex flex-1 flex-col justify-end gap-4 px-2 pb-2">
                  <h3 className="font-display text-[2rem] leading-tight">{p.name}</h3>
                  <div className="flex items-center justify-between gap-4 font-mono text-sm">
                    <span className="text-ink">{p.platform ?? "Website"}</span>
                    <span className="text-stone">{p.category}</span>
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
