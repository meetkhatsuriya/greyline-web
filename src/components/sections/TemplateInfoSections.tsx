import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import type { Template } from "@/content/templates";
import { templateDetails, type TemplateStat } from "@/content/templateDetails";

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="mono-note flex gap-3">
          <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-ash" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TemplateTrustStrip() {
  const items = ["Built in Notion", "Visual QA", "Demo data labelled", "No fake sales or reviews", "Checkout not open yet"];
  return (
    <div className="border-y border-line bg-bone">
      <div className="container-x flex flex-wrap items-center gap-x-8 gap-y-3 py-5">
        {items.map((item) => (
          <p key={item} className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-stone">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ash" />
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function TemplateInfoSections({ template, startIndex }: { template: Template; startIndex: number }) {
  const d = templateDetails[template.slug];
  if (!d) return null;
  const n = (offset: number) => String(startIndex + offset).padStart(2, "0");
  const stats: [string, TemplateStat][] = [
    ["Databases", d.stats.databases],
    ["Pages", d.stats.pages],
    ["Views", d.stats.views],
    ["Charts", d.stats.charts],
    ...(d.stats.systems ? [["Systems", d.stats.systems] as [string, TemplateStat]] : []),
  ];

  return (
    <>
      <TemplateTrustStrip />

      <section className="bg-paper py-20 md:py-28" aria-label="Outcome and fit">
        <div className="container-x">
          <SectionLabel index={n(0)}>Outcome</SectionLabel>
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <Reveal as="h2" className="font-display max-w-[820px] text-[clamp(2.1rem,1.5rem+2.6vw,3.8rem)] leading-[1.12]">
                {d.outcome}
              </Reveal>
              <Reveal as="p" className="mono-note mt-8 max-w-2xl">{d.problem}</Reveal>
              <dl className={`mt-12 grid grid-cols-2 gap-px border border-line bg-line ${stats.length > 4 ? "sm:grid-cols-3 lg:grid-cols-5" : "lg:grid-cols-4"}`}>
                {stats.map(([label, stat]) => (
                  <div key={label} className="bg-bone/50 p-6">
                    <dd className="font-display text-[clamp(2rem,1.5rem+1.2vw,2.7rem)] leading-none [font-variant-numeric:tabular-nums]">{stat.value}</dd>
                    <dt className="eyebrow mt-3 text-stone">{label}</dt>
                    {stat.detail ? (
                      <dd className="mt-1.5 text-xs leading-relaxed text-stone">{stat.detail}</dd>
                    ) : null}
                  </div>
                ))}
              </dl>
              <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-stone">
                Counts verified from the Notion build blueprint · Demo figures labelled
              </p>
            </div>
            <div className="min-w-0 lg:col-span-5">
              <div className="border border-line bg-bone/40 p-7">
                <p className="eyebrow text-stone">Best for</p>
                <p className="mono-note mt-4">{d.bestFor}</p>
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {template.whoFor.map((item) => (
                    <li key={item} className="mono-note flex gap-3">
                      <span aria-hidden className="text-ash">+</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 border border-line p-7">
                <p className="eyebrow text-stone">Not the right fit if</p>
                <List items={d.notFor} />
              </div>
            </div>
          </div>

          <ol className="mt-16 grid gap-px border border-line bg-line md:grid-cols-3">
            {[
              ["Daily", d.workflow.daily],
              ["Weekly", d.workflow.weekly],
              ["Monthly", d.workflow.monthly],
            ].map(([title, body], i) => (
              <Reveal as="li" key={title} delay={i * 0.05} className="bg-paper p-8">
                <p className="font-mono text-xs text-stone">{String(i + 1).padStart(2, "0")} · {title}</p>
                <p className="mono-note mt-5">{body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-bone py-20 md:py-28" aria-label="Inside the system">
        <div className="container-x">
          <SectionLabel index={n(1)}>Inside the system</SectionLabel>
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <Reveal as="h2" className="font-display text-[clamp(2.1rem,1.5rem+2.6vw,3.8rem)] leading-[1.12]">
                Databases with
                <br />
                <span className="italic text-ash">a clear job each.</span>
              </Reveal>
              <Reveal as="p" className="mono-note mt-8 max-w-xl">
                Every database below is part of the built Notion system. Relations and formulas connect
                them where the workflow needs totals, status, progress or ageing.
              </Reveal>
              <div className="mt-10 border-t border-line pt-8">
                <p className="eyebrow text-stone">Key calculations</p>
                <List items={d.formulas} />
              </div>
            </div>
            <div className="min-w-0 lg:col-span-7">
              <div className="overflow-x-auto border border-line bg-paper">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <caption className="sr-only">{template.name} databases and purpose</caption>
                  <thead>
                    <tr className="border-b border-line bg-bone font-mono text-[0.65rem] uppercase tracking-[0.12em] text-stone">
                      <th scope="col" className="px-5 py-4 font-medium">Database</th>
                      <th scope="col" className="px-5 py-4 font-medium">Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.databases.map(([name, purpose]) => (
                      <tr key={name} className="border-b border-line last:border-b-0">
                        <th scope="row" className="px-5 py-4 align-top font-medium text-ink">{name}</th>
                        <td className="px-5 py-4 align-top leading-relaxed text-ash">{purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-8 border border-line bg-paper p-7">
                <p className="eyebrow text-stone">Dashboard sections</p>
                <List items={d.dashboard} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28" aria-label="Demo data, tracking and decisions">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <SectionLabel index={n(2)}>Demo data</SectionLabel>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.1rem,1.5rem+2.6vw,3.8rem)] leading-[1.12]">
              See it working.
              <br />
              <span className="italic text-ash">Then make it yours.</span>
            </Reveal>
            <Reveal as="p" className="mono-note mt-8 max-w-xl">{d.demo}</Reveal>
            <dl className="mt-10 border-t border-line">
              {d.demoFigures.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                  <dt className="mono-note">{label}</dt>
                  <dd className="font-mono text-sm text-ink [font-variant-numeric:tabular-nums]">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-stone">
              Labelled demo QA figures in USD · Converted at 3.6725 AED per USD where the build demo used AED · Not client results
            </p>
          </div>
          <div className="min-w-0 lg:col-span-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="border border-line bg-bone/40 p-7">
                <p className="eyebrow text-stone">What you can track</p>
                <List items={d.track} />
              </div>
              <div className="border border-line bg-bone/40 p-7">
                <p className="eyebrow text-stone">Decisions it helps make</p>
                <List items={d.decisions} />
              </div>
            </div>
            <div className="mt-6 border border-line p-7">
              <p className="eyebrow text-stone">Requirements and honest limits</p>
              <List items={[
                "Notion account required. Designed for the free plan, with paid plans mainly for larger team permissions.",
                "Duplicate into your workspace at launch through the checkout delivery link.",
                ...d.limits,
                "Launch price, licence, refund and support details are still to confirm before sale.",
              ]} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function BundleUpgradeNote({ template }: { template: Template }) {
  if (template.slug === "greyline-templates-bundle") return null;
  return (
    <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-5 border border-line bg-bone/50 p-7">
      <div className="min-w-0">
        <p className="eyebrow text-stone">Bundle upgrade path</p>
        <p className="mono-note mt-3 max-w-2xl">
          This system is also part of The Greyline Bundle, with all nine systems organised by one hub,
          setup order, checklist and version log. Bundle price and terms are still to confirm.
        </p>
      </div>
      <Link
        href="/templates/greyline-templates-bundle"
        className="inline-flex min-h-11 shrink-0 items-center font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white"
      >
        See the bundle
      </Link>
    </Reveal>
  );
}
