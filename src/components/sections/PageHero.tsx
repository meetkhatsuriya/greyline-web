import LineReveal from "@/components/motion/LineReveal";
import Reveal from "@/components/motion/Reveal";
import type { ReactNode } from "react";

type Props = {
  /** kept for compatibility; not shown in the minimal layout */
  eyebrow?: string;
  index?: string;
  lines: ReactNode[];
  intro?: ReactNode;
  aside?: ReactNode;
  dark?: boolean;
};

/** Minimal page opener: one large grey title, centred in generous space, with an optional short intro. */
export default function PageHero({ lines, intro }: Props) {
  return (
    <section className="grain overflow-hidden bg-paper text-ink">
      <div className="page-hero-inner container-x relative z-[2] flex min-h-[62svh] flex-col items-center justify-center pb-16 pt-40 text-center md:min-h-[70svh]">
        <LineReveal as="h1" immediate lines={lines} className="font-display max-w-[18ch] text-display-lg leading-[1] text-stone" />
        {intro && (
          <Reveal delay={0.3} className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-ash">
            {intro}
          </Reveal>
        )}
      </div>
    </section>
  );
}
