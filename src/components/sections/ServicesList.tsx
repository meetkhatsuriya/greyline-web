import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { services } from "@/content/services";

/** Large numbered list of the six departments. */
export default function ServicesList({ dark: _dark = false }: { dark?: boolean }) {
  void _dark;
  const dark = false;
  const line = dark ? "border-line-dark" : "border-line";
  return (
    <ul className={`border-t ${line}`}>
      {services.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={i * 0.05} className={`border-b ${line}`}>
          <Link
            href={`/services/${s.slug}`}
            className="service-row group grid grid-cols-12 items-baseline gap-x-4 gap-y-3 px-2 py-7 md:px-4 md:py-9"
          >
            <span className={`eyebrow col-span-2 md:col-span-1 ${dark ? "text-stone" : "text-mute"}`}>{s.number}</span>
            <span className="font-display col-span-10 text-[clamp(1.55rem,0.95rem+2vw,2.9rem)] leading-[1.05] transition-transform duration-[560ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3 group-focus-visible:translate-x-3 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 md:col-span-6">
              {s.title}
              {s.badge && (
                <span className="ml-3 inline-block translate-y-[-0.55em] rounded-full border border-ash/50 px-2.5 py-1 align-middle font-mono text-[0.58rem] uppercase tracking-[0.14em] text-ash">{s.badge}</span>
              )}
            </span>
            <span className={`col-span-10 col-start-3 max-w-md text-[0.95rem] leading-relaxed md:col-span-4 md:col-start-8 ${dark ? "text-ash" : "text-mute"}`}>
              {s.short}
              <span className="mt-3 block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone">
                {s.timeline.label} · {s.pricing.label}
              </span>
            </span>
            <span className="col-span-12 hidden justify-end md:col-span-1 md:flex">
              <span className={`flex h-12 w-12 items-center justify-center rounded-full border transition-[background-color,color,border-color] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] ${dark ? "border-line-dark group-hover:bg-paper group-hover:text-ink group-focus-visible:bg-paper group-focus-visible:text-ink" : "border-line group-hover:bg-ink group-hover:text-paper group-focus-visible:bg-ink group-focus-visible:text-paper"}`}>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-45 group-focus-visible:rotate-45 motion-reduce:transition-none" />
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
