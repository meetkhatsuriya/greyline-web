"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Enter-only page transition: a short opacity fade with no residual
 * transform, so sticky scroll scenes, fixed elements and Lenis scroll
 * restoration are never disturbed. Exit animations were assessed and
 * rejected: delaying the route swap collapses pinned sections and fights
 * the scroll reset.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}
