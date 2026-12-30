import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import Magnetic from "@/components/motion/Magnetic";

type Variant = "solid" | "light" | "outline" | "outline-light";

/* Fill sweep on hover/focus (see .btn-sweep in globals.css): solid pills
   wipe to carbon, outline pills wipe to ink while the label turns paper. */
const styles: Record<Variant, string> = {
  solid: "bg-ink text-paper [--sweep:var(--color-carbon)]",
  light: "bg-ink text-paper [--sweep:var(--color-carbon)]",
  outline: "border border-ink/25 text-ink hover:border-ink hover:text-paper focus-visible:border-ink focus-visible:text-paper [--sweep:var(--color-ink)]",
  "outline-light": "border border-ink/25 text-ink hover:border-ink hover:text-paper focus-visible:border-ink focus-visible:text-paper [--sweep:var(--color-ink)]",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  track?: string;
  trackLabel?: string;
  magnetic?: boolean;
};

export default function Button({ href, children, variant = "solid", className = "", external, track, trackLabel, magnetic = true }: Props) {
  const cls = `btn-sweep group inline-flex min-h-11 items-center gap-3 rounded-full px-6 py-3.5 text-[0.8rem] font-medium uppercase tracking-[0.12em] transition-[color,border-color,scale] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] active:scale-[0.98] active:duration-[140ms] motion-reduce:active:scale-100 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="relative inline-flex h-4 w-4 overflow-hidden" aria-hidden>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full group-hover:translate-x-full group-focus-visible:-translate-y-full group-focus-visible:translate-x-full" />
        <ArrowUpRight className="absolute h-4 w-4 -translate-x-full translate-y-full transition-transform duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0" />
      </span>
    </>
  );
  const data = track ? { "data-track": track, "data-track-label": trackLabel ?? String(children) } : {};
  const isExternal = external ?? /^https?:|^mailto:|^tel:/.test(href);
  const el = isExternal ? (
    <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" {...data}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls} {...data}>
      {inner}
    </Link>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
