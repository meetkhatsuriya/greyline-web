"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

/**
 * Wireframe concept to live design comparison. The left side is a design
 * concept skeleton, not a client "before" screenshot; the right side is
 * the live Magana design. Labels sit in a bar above the frame so they
 * never cover the photo. The skeleton mirrors the Magana layout at the
 * same scale: nav row, centred logo, headline band, model block and
 * call to action, so structure and finish line up under the handle.
 */
export default function DesignSlider() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  const fromPointer = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(94, Math.max(6, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <figure>
      {/* Label bar: outside the photo, nothing interrupts the design */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="rounded-full border border-line bg-graphite px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-ash">
          <span className="sm:hidden">Structure</span><span className="hidden sm:inline">Concept wireframe · Structure</span>
        </span>
        <span className="hidden font-mono text-[0.62rem] uppercase tracking-[0.14em] text-stone sm:block">
          Drag to compare
        </span>
        <span className="rounded-full border border-line bg-paper px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-ink">
          <span className="sm:hidden">Live · Magana</span><span className="hidden sm:inline">Live design · Magana</span>
        </span>
      </div>

      <div
        ref={ref}
        className="relative aspect-[4/3] touch-pan-y select-none overflow-hidden rounded-[24px] border border-line bg-graphite sm:aspect-[1266/520]"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e.clientX); }}
        onPointerMove={(e) => { if (e.buttons) fromPointer(e.clientX); }}
      >
        {/* Concept wireframe, mirroring the Magana layout proportions */}
        <div className="absolute inset-0 bg-[#181818]" aria-hidden>
          {/* Nav row: links left, logo centre, actions right */}
          <div className="absolute inset-x-[5%] top-[6%] flex items-start justify-between">
            <span className="flex gap-2.5 pt-1.5 sm:gap-3.5">
              <i className="h-2 w-10 rounded bg-stone/50 sm:w-14" />
              <i className="hidden h-2 w-12 rounded bg-stone/40 sm:block" />
              <i className="h-2 w-9 rounded bg-stone/40 sm:w-11" />
              <i className="hidden h-2 w-12 rounded bg-stone/35 md:block" />
            </span>
            <span className="flex flex-col items-center gap-1.5">
              <i className="block h-4 w-7 rounded-[4px] border border-stone/60 sm:h-5 sm:w-9" />
              <i className="block h-2 w-16 rounded bg-stone/60 sm:w-20" />
            </span>
            <span className="flex items-center gap-2.5 pt-0.5 sm:gap-3.5">
              <i className="hidden h-2 w-12 rounded bg-stone/40 sm:block" />
              <i className="h-7 w-16 rounded-full border border-stone/45 sm:h-8 sm:w-24" />
            </span>
          </div>

          {/* Headline band across the middle, as in the live design */}
          <p className="font-display absolute inset-x-0 top-[38%] whitespace-nowrap text-center text-[clamp(1.6rem,6.2vw,4.6rem)] font-semibold uppercase leading-none tracking-[0.02em] text-stone/25">
            Time that matters
          </p>

          {/* Model block, right of centre, same footprint as the photo */}
          <div className="absolute bottom-0 right-[20%] top-[24%] w-[20%] rounded-t-[999px] bg-gradient-to-b from-stone/25 via-stone/15 to-stone/5 sm:right-[22%] sm:w-[17%]" />

          {/* Call to action, bottom left */}
          <span className="absolute bottom-[11%] left-[5%] block h-8 w-28 rounded-[4px] bg-stone/50 sm:h-9 sm:w-36" />
          <span className="absolute bottom-[5%] left-[5%] block h-2 w-24 rounded bg-stone/35" />
        </div>

        {/*
          Live design, revealed by the handle. Source screenshot is
          1266x520 and the frame matches that aspect from sm up, so the
          photo is shown whole with no crop and no distortion. On phones
          the taller frame crops the sides with object-cover, which never
          stretches the image. Quality must stay in the allowed list in
          next.config (75 or 90).
        */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <Image
            src="/portfolio/magana.webp"
            alt="Magana live website design"
            fill
            quality={90}
            sizes="(min-width: 1700px) 1024px, (min-width: 1024px) 64vw, 100vw"
            className="object-cover object-[62%_center] sm:object-center"
          />
        </div>

        <span aria-hidden className="absolute inset-y-0 w-px bg-ink/90 shadow-[0_0_24px_rgba(255,255,255,0.45)]" style={{ left: `${pos}%` }} />
        <span
          aria-hidden
          className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper text-ink shadow-[0_16px_40px_-12px_rgba(0,0,0,0.9)] sm:h-12 sm:w-12"
          style={{ left: `${pos}%` }}
        >
          <MoveHorizontal className="h-5 w-5" />
        </span>
      </div>

      <figcaption className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-[0.72rem] text-stone">Drag, or use the slider. Left is the concept structure, right is the finished live design.</span>
        <label className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-stone">
          Compare
          <input
            type="range"
            min={6}
            max={94}
            value={Math.round(pos)}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Reveal live design"
            className="compare-range w-44"
          />
        </label>
      </figcaption>
    </figure>
  );
}
