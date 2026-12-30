"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  { step: "Brief", when: "Day 1", body: "Goals, pages and launch date agreed in writing." },
  { step: "Design", when: "Days 2–3", body: "Custom design direction you can react to quickly." },
  { step: "Build", when: "Days 4–6", body: "Pages, forms, tracking and integrations built and tested." },
  { step: "Launch", when: "Day 7", body: "Live, checked on real devices, with handover walkthrough." },
];

/** Process line that draws across as the section enters, markers lighting in sequence. */
export default function ProcessTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) { setActive(true); io.disconnect(); } },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={ref} className="relative mx-auto mt-14 grid max-w-[1040px] grid-cols-2 gap-x-6 gap-y-12 px-6 md:mt-16 md:grid-cols-4">
      <span aria-hidden className="absolute left-6 right-6 top-0 hidden h-px bg-line md:block" />
      <span
        aria-hidden
        className="absolute left-6 right-6 top-0 hidden h-px origin-left bg-ash transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none md:block"
        style={{ transform: `scaleX(${active ? 1 : 0})` }}
      />
      {steps.map((p, i) => (
        <li key={p.step} className="relative border-t border-line pt-6 md:border-t-0">
          <span
            aria-hidden
            className={`absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full transition-[background-color,box-shadow] duration-[560ms] motion-reduce:transition-none ${active ? "bg-ink shadow-[0_0_18px_rgba(255,255,255,0.55)]" : "bg-stone/40"}`}
            style={{ transitionDelay: `${i * 320}ms` }}
          />
          <p className="font-mono text-xs text-stone [font-variant-numeric:tabular-nums]">{String(i + 1).padStart(2, "0")}</p>
          <p className="font-display mt-4 text-[clamp(1.8rem,1.3rem+1.4vw,2.6rem)] leading-none">{p.step}</p>
          <p className="mt-3 font-mono text-xs text-ash">{p.when}</p>
          <p className="mt-3 max-w-[220px] text-sm leading-relaxed text-mute">{p.body}</p>
        </li>
      ))}
    </ol>
  );
}
