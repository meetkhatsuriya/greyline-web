import Image from "next/image";
import type { CSSProperties } from "react";

export type Result = {
  client: string;
  /** The headline result, as the client would say it. */
  metric: string;
  /** Portrait photo from the client's site, or leave out for a typographic panel. */
  photo?: string;
  /** Big figure shown on the panel when there is no photo. */
  figure?: string;
  url?: string;
  /** Optional client quote with name. Only add real quotes. */
  quote?: { text: string; by: string };
};

/**
 * Client results that slide sideways on their own, one at a time.
 * Pure CSS (no JavaScript), so it also runs in the static preview.
 * Hovering pauses the slider.
 */
export default function ResultsSlider({ items }: { items: Result[] }) {
  const n = items.length;
  const slides = [...items, items[0]]; // clone of the first slide for a seamless loop
  const style = { "--n": n, "--dur": `${n * 5.5}s` } as CSSProperties;

  return (
    <div className="results-slider group relative overflow-hidden" style={style}>
      <ul className="results-track flex" style={{ width: `${slides.length * 100}%` }}>
        {slides.map((r, i) => (
          <li
            key={`${r.client}-${i}`}
            aria-hidden={i >= n || undefined}
            className="grid shrink-0 items-center gap-8 px-1 md:grid-cols-12 md:gap-12"
            style={{ width: `${100 / slides.length}%` }}
          >
            <div className="relative aspect-[3/4] w-[62%] overflow-hidden rounded-[18px] bg-graphite ring-1 ring-white/10 sm:w-[44%] md:col-span-4 md:w-full">
              {r.photo ? (
                <Image src={r.photo} alt={`${r.client}`} fill sizes="(min-width: 768px) 30vw, 60vw" className="object-cover" />
              ) : (
                <div className="absolute inset-0 flex flex-col justify-between bg-[radial-gradient(120%_80%_at_20%_10%,#2a2a2a_0%,#111_55%,#0a0a0a_100%)] p-7">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone">{r.client}</span>
                  <span className="font-display text-[clamp(3.4rem,2.4rem+3vw,5.6rem)] leading-none [font-variant-numeric:lining-nums]">{r.figure}</span>
                </div>
              )}
            </div>
            <div className="md:col-span-8">
              <p className="font-sans text-[0.95rem] font-semibold uppercase tracking-[0.08em]">{r.client}</p>
              <p className="font-display mt-5 max-w-[760px] text-[clamp(2rem,1.3rem+2.8vw,4rem)] leading-[1.12] [font-variant-numeric:lining-nums]">{r.metric}</p>
              {r.quote && (
                <blockquote className="mono-note mt-8 max-w-[520px]">
                  &ldquo;{r.quote.text}&rdquo;
                  <footer className="mt-2 text-ash">{r.quote.by}</footer>
                </blockquote>
              )}
              {r.url && (
                <a href={r.url} target="_blank" rel="noopener noreferrer" tabIndex={i >= n ? -1 : undefined} className="mt-8 inline-block font-mono text-sm text-ink underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white">
                  Visit the site &gt;
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* progress: one bar per result, filling in turn */}
      <div className="mt-12 flex gap-2" aria-hidden>
        {items.map((r, i) => (
          <span key={r.client} className="relative h-[2px] flex-1 overflow-hidden bg-white/15">
            <span className="results-bar absolute inset-0 origin-left bg-white" style={{ "--k": i } as CSSProperties} />
          </span>
        ))}
      </div>
    </div>
  );
}
