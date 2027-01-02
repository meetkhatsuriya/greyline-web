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
 * Every slide sits in the same spot and moves on its own small layer (only two move at once),
 * which keeps it smooth. Pure CSS, so it also runs in the static preview.
 */
export default function ResultsSlider({ items }: { items: Result[] }) {
  const n = items.length;
  // One timeline drives both the slides and the progress bars, so they cannot drift:
  // each result holds still for `holdShare` of its slot while its bar fills, the bar
  // reaches 100% at the exact moment the slide starts leaving, stays full through the
  // slide, then resets as the next result lands and its bar starts.
  const per = 3.6; // seconds per result, hold + slide together
  const holdShare = 0.8; // share of the slot spent holding still (bar filling)
  const dur = n * per;
  const pct = (x: number) => `${+(x * 100).toFixed(3)}%`;
  const out = 1 / n; // the moment a slide has finished leaving
  const hold = holdShare / n; // the moment it starts leaving, and its bar completes
  const keyframes = `@keyframes result-slide-${n} {
  0%, ${pct(hold)} { transform: translate3d(0,0,0); visibility: visible; }
  ${pct(out)} { transform: translate3d(-100%,0,0); visibility: visible; }
  ${pct(out + 0.0001)}, ${pct(1 - (out - hold))} { transform: translate3d(100%,0,0); visibility: hidden; }
  ${pct(1 - (out - hold) + 0.0001)} { visibility: visible; }
  100% { transform: translate3d(0,0,0); visibility: visible; }
}
@keyframes result-bar-${n} {
  0% { transform: scaleX(0); }
  ${pct(hold)}, ${pct(out)} { transform: scaleX(1); }
  ${pct(out + 0.0001)}, 100% { transform: scaleX(0); }
}`;
  // a negative delay starts each slide part-way through the cycle, so slide i is on screen at i * per seconds
  const delay = (i: number) => `${-(((n - i) % n) * per)}s`;

  return (
    <div className="results-slider group relative" style={{ "--dur": `${dur}s` } as CSSProperties}>
      <style>{keyframes}</style>
      <ul className="grid overflow-hidden [contain:paint]">
        {items.map((r, i) => (
          <li
            key={r.client}
            className="result-slide grid items-center gap-8 px-1 [grid-area:1/1] md:grid-cols-12 md:gap-12"
            style={{ animationName: `result-slide-${n}`, animationDelay: delay(i) } as CSSProperties}
          >
            <div className="relative aspect-[3/4] w-[min(62%,20rem)] overflow-hidden rounded-[18px] bg-graphite ring-1 ring-white/10 md:col-span-4 md:w-full">
              {/* Quality must be one of images.qualities in next.config.ts (75 or 90);
                  any other value makes the optimizer return 400 and the photo vanish.
                  All slides load eagerly at low priority (first at auto) so a photo is
                  never blank when its slide arrives; each file is only tens of KB. */}
              {r.photo ? (
                <Image src={r.photo} alt={r.client} fill loading="eager" fetchPriority={i === 0 ? "auto" : "low"} quality={75} sizes="(min-width: 768px) 34vw, 62vw" className="object-cover" />
              ) : (
                <div className="absolute inset-0 flex flex-col justify-between bg-[radial-gradient(120%_80%_at_20%_10%,#2a2a2a_0%,#111_55%,#0a0a0a_100%)] p-7">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone">{r.client}</span>
                  <span className="font-display text-[clamp(3.4rem,2.4rem+3vw,5.6rem)] leading-none [font-variant-numeric:lining-nums]">{r.figure}</span>
                </div>
              )}
            </div>
            <div className="md:col-span-8">
              <p className="eyebrow text-stone">{r.client}</p>
              <p className="font-display mt-5 max-w-[760px] text-[clamp(2rem,1.3rem+2.8vw,4rem)] leading-[1.12] [font-variant-numeric:lining-nums]">{r.metric}</p>
              {r.quote && (
                <blockquote className="mono-note mt-8 max-w-[520px]">
                  &ldquo;{r.quote.text}&rdquo;
                  <footer className="mt-2 text-ash">{r.quote.by}</footer>
                </blockquote>
              )}
              {r.url && (
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center font-mono text-sm text-ink underline decoration-white/30 underline-offset-[6px] transition-colors duration-[360ms] hover:decoration-white">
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
          <span key={r.client} className="relative h-px flex-1 overflow-hidden bg-white/15">
            <span
              className="results-bar absolute inset-0 origin-left bg-white"
              style={{ animationName: `result-bar-${n}`, animationDelay: `${i * per}s` } as CSSProperties}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
