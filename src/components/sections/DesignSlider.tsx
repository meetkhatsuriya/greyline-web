"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

/**
 * Wireframe concept to live design comparison. The left side is a design
 * concept skeleton, not a client "before" screenshot; the right side is
 * the live Magana design.
 */
export default function DesignSlider() {
  const [pos, setPos] = useState(52);
  const ref = useRef<HTMLDivElement>(null);

  const fromPointer = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <figure>
      <div
        ref={ref}
        className="relative aspect-[4/3] touch-pan-y select-none overflow-hidden rounded-[24px] border border-line bg-graphite sm:aspect-[1266/520]"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e.clientX); }}
        onPointerMove={(e) => { if (e.buttons) fromPointer(e.clientX); }}
      >
        {/* Concept wireframe */}
        <div className="absolute inset-0 bg-[#181818] p-[6%] sm:p-[3.5%_5%]" aria-hidden>
          <div className="flex items-center justify-between">
            <span className="h-3 w-24 rounded bg-stone/60" />
            <span className="hidden gap-3 sm:flex"><i className="h-2 w-12 rounded bg-stone/45" /><i className="h-2 w-12 rounded bg-stone/45" /><i className="h-2 w-12 rounded bg-stone/45" /></span>
            <span className="h-8 w-24 rounded-full border border-stone/40" />
          </div>
          <div className="mt-[9%] space-y-3 sm:mt-[3.5%] sm:space-y-2.5">
            <span className="block h-8 w-[62%] rounded bg-stone/55 sm:h-9" />
            <span className="block h-8 w-[48%] rounded bg-stone/40 sm:h-9" />
            <span className="block h-3 w-[38%] rounded bg-stone/45" />
            <span className="mt-5 block h-10 w-36 rounded-full bg-stone/60 sm:mt-3 sm:h-8" />
          </div>
          <div className="absolute bottom-[7%] left-[6%] right-[6%] grid grid-cols-3 gap-3 sm:bottom-[6%] sm:left-[5%] sm:right-[5%]">
            <span className="aspect-[4/3] rounded-xl border border-stone/40 bg-bone sm:aspect-[21/8]" />
            <span className="aspect-[4/3] rounded-xl border border-stone/40 bg-bone sm:aspect-[21/8]" />
            <span className="aspect-[4/3] rounded-xl border border-stone/40 bg-bone sm:aspect-[21/8]" />
          </div>
        </div>

        {/*
          Live design, revealed by the handle. The source screenshot is
          1266x520, so the frame matches that aspect on larger screens:
          the photo is never upscaled or side cropped. Quality must stay
          within the allowed list in next.config (75 or 90).
        */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <Image src="/portfolio/magana.webp" alt="Magana live website design" fill quality={90} sizes="(min-width: 1700px) 1024px, (min-width: 1024px) 64vw, 100vw" className="object-cover" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" aria-hidden />
        </div>

        <span className="absolute left-4 top-4 rounded-full border border-line bg-paper/85 px-2.5 py-1.5 font-mono text-[0.54rem] uppercase tracking-[0.1em] text-ash sm:px-3 sm:text-[0.62rem] sm:tracking-[0.14em] backdrop-blur-sm">Concept wireframe</span>
        <span className="absolute right-4 top-4 rounded-full border border-line bg-paper/85 px-2.5 py-1.5 font-mono text-[0.54rem] uppercase tracking-[0.1em] text-ink sm:px-3 sm:text-[0.62rem] sm:tracking-[0.14em] backdrop-blur-sm">Live design · Magana</span>

        <span aria-hidden className="absolute inset-y-0 w-px bg-ink/90 shadow-[0_0_24px_rgba(255,255,255,0.45)]" style={{ left: `${pos}%` }} />
        <span
          aria-hidden
          className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper text-ink shadow-[0_16px_40px_-12px_rgba(0,0,0,0.9)]"
          style={{ left: `${pos}%` }}
        >
          <MoveHorizontal className="h-5 w-5" />
        </span>
      </div>
      <figcaption className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-[0.72rem] text-stone">Drag, or use the slider. Left is a concept wireframe, right is the live design.</span>
        <label className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-stone">
          Compare
          <input
            type="range"
            min={4}
            max={96}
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
