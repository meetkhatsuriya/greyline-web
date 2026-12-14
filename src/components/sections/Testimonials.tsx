import { testimonials } from "@/content/company";
import Reveal from "@/components/motion/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

/** Renders only when genuine testimonials exist in content/company.ts. */
export default function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="bg-paper py-28 md:py-40">
      <div className="container-x">
        <SectionLabel>Client words</SectionLabel>
        <div className="mt-14 grid gap-16 md:grid-cols-2">
          {testimonials.map((t) => (
            <Reveal key={t.name}>
              <blockquote>
                <p className="font-display text-display-sm leading-[1.1]">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-6 text-sm text-mute">{t.name}, {t.role}, {t.company}</footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
