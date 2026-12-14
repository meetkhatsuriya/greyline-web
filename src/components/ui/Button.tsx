import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import Magnetic from "@/components/motion/Magnetic";

type Variant = "solid" | "light" | "outline" | "outline-light";

const styles: Record<Variant, string> = {
  solid: "bg-ink text-paper hover:bg-carbon",
  light: "bg-ink text-paper hover:bg-carbon",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  "outline-light": "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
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
  const cls = `group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[0.8rem] font-medium uppercase tracking-[0.12em] transition-colors duration-500 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className="relative inline-flex h-4 w-4 overflow-hidden" aria-hidden>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full group-hover:translate-x-full" />
        <ArrowUpRight className="absolute h-4 w-4 -translate-x-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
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
