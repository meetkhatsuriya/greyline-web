import Reveal from "@/components/motion/Reveal";

const stages = [
  { k: "Build", d: "Website Design & Development", n: "01" },
  { k: "Attract", d: "Digital Marketing", n: "02" },
  { k: "Capture", d: "Lead Generation", n: "03" },
  { k: "Nurture", d: "CRM & Marketing Automation", n: "04" },
  { k: "Measure", d: "Analytics & Growth Optimisation", n: "05" },
];

/** The five departments shown as one connected system along a single grey line. */
export default function SystemFlow() {
  return (
    <div className="relative">
      <div className="absolute left-0 right-0 top-[11px] hidden h-px bg-line-dark md:block" aria-hidden />
      <ol className="grid gap-10 md:grid-cols-5 md:gap-6">
        {stages.map((s, i) => (
          <Reveal as="li" key={s.k} delay={i * 0.08} className="relative">
            <span className="relative z-10 block h-[23px] w-[23px] rounded-full border border-stone bg-paper p-[6px]" aria-hidden>
              <span className="block h-full w-full rounded-full bg-ink" />
            </span>
            <p className="eyebrow mt-6 text-stone">{s.n}</p>
            <p className="font-display mt-2 text-3xl">{s.k}</p>
            <p className="mt-2 text-sm text-ash">{s.d}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
