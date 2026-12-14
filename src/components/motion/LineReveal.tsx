"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  delay?: number;
  /** animate on mount (hero) instead of when scrolled into view */
  immediate?: boolean;
};

/**
 * Masked line-by-line headline reveal. The in-view trigger sits on the
 * (unclipped) heading itself; the lines animate via variants. Text stays in
 * the DOM for SEO and screen readers.
 */
export default function LineReveal({ lines, as = "h2", className, lineClassName, delay = 0, immediate }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const line: Variants = {
    hidden: { y: "110%" },
    show: (i: number) => ({ y: "0%", transition: { duration: 1.1, delay: delay + i * 0.09, ease: [0.16, 1, 0.3, 1] } }),
  };
  const trigger = immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.2 } };

  return (
    <Tag className={className} initial={reduce ? false : "hidden"} {...trigger}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.16em] -mb-[0.16em]">
          <motion.span className={`block ${lineClassName ?? ""}`} variants={line} custom={i}>
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
