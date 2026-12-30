"use client";

import { motion, useReducedMotion } from "framer-motion";

/** "(01) - Label" with the signature grey line, which draws itself in on scroll. */
export default function SectionLabel({ index, children, dark = false, className = "" }: { index?: string; children: React.ReactNode; dark?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={`flex items-center gap-4 ${dark ? "text-ash" : "text-mute"} ${className}`}>
      {index && <span className="eyebrow">({index})</span>}
      <motion.span
        aria-hidden
        className={`h-px w-10 origin-left ${dark ? "bg-line-dark" : "bg-line"}`}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
      <span className="eyebrow">{children}</span>
    </div>
  );
}
