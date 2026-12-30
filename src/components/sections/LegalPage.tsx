import PageHero from "@/components/sections/PageHero";

export type LegalBlock = string | { list: string[] };
export type LegalSection = { id: string; title: string; body: LegalBlock[] };

/** Shared layout for the Privacy Policy and Terms pages: numbered sections with a contents list. */
export default function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero lines={[title]} intro={intro} />
      <section className="bg-paper pb-28 pt-4 md:pb-36">
        <div className="container-x grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-14">
          <aside className="md:col-span-4 lg:col-span-3">
            <div className="md:sticky md:top-28">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-stone">Last updated {updated}</p>
              <nav aria-label="Contents" className="mt-8 border-t border-white/10 pt-6">
                <ol className="space-y-3 text-sm">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="flex min-h-11 items-center gap-3 text-ash transition-colors duration-[360ms] hover:text-ink">
                        <span className="font-mono text-stone [font-variant-numeric:tabular-nums]">{String(i + 1).padStart(2, "0")}</span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          <div className="space-y-16 md:col-span-8 lg:col-span-7 lg:col-start-5">
            {sections.map((s, i) => (
              <article key={s.id} id={s.id} className="scroll-mt-28 border-t border-white/10 pt-8">
                <h2 className="font-display flex items-baseline gap-4 text-[clamp(1.6rem,1.2rem+1.2vw,2.2rem)] leading-tight">
                  <span className="font-mono text-sm text-stone">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                <div className="mt-5 space-y-4 leading-relaxed text-mute">
                  {s.body.map((b, k) =>
                    typeof b === "string" ? (
                      <p key={k}>{b}</p>
                    ) : (
                      <ul key={k} className="space-y-2 pl-5 list-disc marker:text-stone">
                        {b.list.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    ),
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
