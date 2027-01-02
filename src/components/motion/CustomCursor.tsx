"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Desktop-only cursor ring that follows with a soft lerp and grows over
 * interactive elements, showing "View" over project cards. The native
 * cursor stays visible, touch and reduced-motion users never see it.
 * Performance: no blend mode, no width or height animation, state only
 * changes when label or grown state changes, frame loop stops on settle.
 */
export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [grown, setGrown] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0;
    let curLabel = "", curGrown = false, curVisible = false;
    const loop = () => {
      raf = 0;
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      if (ref.current) ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      if (!curVisible) { curVisible = true; setVisible(true); }
      const t = e.target as HTMLElement;
      const view = t.closest("[data-cursor='view'], [data-cursor='buy']");
      const buy = t.closest("[data-cursor='buy']");
      const interactive = t.closest("a, button, input, select, textarea, label, [role='combobox']");
      const nextLabel = buy ? "Buy" : view ? "View" : "";
      const nextGrown = Boolean(view || interactive);
      if (nextLabel !== curLabel) { curLabel = nextLabel; setLabel(nextLabel); }
      if (nextGrown !== curGrown) { curGrown = nextGrown; setGrown(nextGrown); }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => { curVisible = false; setVisible(false); };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none fixed left-0 top-0 z-[90] hidden h-16 w-16 items-center justify-center rounded-full border border-white/70 transition-[scale,opacity,background-color] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] [@media(hover:hover)_and_(pointer:fine)]:flex ${label ? "scale-100 bg-white" : grown ? "scale-[0.69]" : "scale-[0.375]"} ${visible ? "opacity-100" : "opacity-0"}`}
    >
      {label && <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-black">{label}</span>}
    </div>
  );
}
