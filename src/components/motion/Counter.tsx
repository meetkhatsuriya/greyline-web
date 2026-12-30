"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function Counter({ to, pad = 2, delay = 0, className }: { to: number; pad?: number; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(to);

  useEffect(() => {
    if (!inView || reduce) return;
    /* Already on screen at load (hero stats): keep the final value instead
       of flashing it, dropping to 0 and counting back up. Only count when
       the number scrolls into view. */
    const r = ref.current?.getBoundingClientRect();
    if (r && r.top < window.innerHeight && r.bottom > 0 && performance.now() < 1200) return;
    const c = animate(0, to, { duration: 1.4, delay, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce, delay]);

  return (
    <span
      ref={ref}
      className={className}
      aria-label={String(to)}
      style={{ display: "inline-block", minWidth: `${String(to).length}ch`, textAlign: "right" }}
    >
      <span aria-hidden>{String(val).padStart(pad, "0")}</span>
    </span>
  );
}
