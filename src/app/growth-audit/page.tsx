import PageHero from "@/components/sections/PageHero";
import EnquiryForm from "@/components/forms/EnquiryForm";
import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/motion/Reveal";
import LineReveal from "@/components/motion/LineReveal";
import Faq from "@/components/sections/Faq";
import { auditAreas } from "@/content/company";
import AuditPreview from "@/components/sections/AuditPreview";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Free Growth Audit: Website, Ads, SEO, CRM & Automation Review",
  description: "Request a free, personalised growth audit covering your website, lead generation, search visibility, advertising, CRM, follow-up and automation opportunities.",
  path: "/growth-audit",
});

const steps = [
  { t: "Request", b: "Share your website and a few details about your business. It takes two minutes." },
  { t: "Review", b: "We review your website, visibility, campaigns and lead journey from the outside. No logins needed to start." },
  { t: "Walkthrough", b: "You receive a prioritised summary and, if you'd like, a 30-minute call to walk through it." },
];

const faqs = [
  { q: "Is the audit really free?", a: "Yes. There's no cost and no obligation. We offer it because it's the best way to show how we think, and to find out whether we can genuinely help." },
  { q: "Who is it for?", a: "Businesses with an existing website that are actively investing in growth, or ready to. We may decline requests where we don't think we can add value, and we'll tell you why." },
  { q: "Do you need access to my accounts?", a: "Not to begin. The first review uses public information. If you'd like a deeper look at ad accounts, analytics or CRM, we'll ask for read-only access." },
  { q: "How long does it take?", a: "We aim to deliver within five business days of confirming your request." },
];

export default function GrowthAuditPage() {
  return (
    <>
      <PageHero
        eyebrow="Free growth audit"
        lines={["Find out where", <span key="g" className="italic text-ash">growth is leaking.</span>]}
        intro="A personalised review of the systems behind your growth, with clear, prioritised recommendations, yours to keep, whether or not we work together."
      />

      <section className="bg-paper py-28 md:py-36">
        <div className="container-x grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-14">
          <div className="md:col-span-4">
            <SectionLabel index="01">What we review</SectionLabel>
          </div>
          <ol className="border-t border-line md:col-span-8">
            {auditAreas.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.04} className="grid gap-2 border-b border-line py-6 md:grid-cols-8">
                <span className="eyebrow pt-1 text-stone md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-2xl md:col-span-3">{a.title}</span>
                <span className="text-mute md:col-span-4">{a.body}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="theme-dark bg-paper py-24 text-ink md:py-32">
        <div className="container-x">
          <SectionLabel index="02" dark>How it works</SectionLabel>
          <ol className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 0.08}>
                <p className="font-display text-7xl text-stone">{i + 1}</p>
                <h3 className="font-display mt-6 text-3xl">{s.t}</h3>
                <p className="mt-3 leading-relaxed text-ash">{s.b}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-28 md:py-36" aria-label="What your audit looks like">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index="02b">What you receive</SectionLabel>
            <LineReveal className="font-display mt-8 text-display-sm leading-[1.05]" lines={["Prioritised,", "not a data dump."]} />
            <p className="mt-6 leading-relaxed text-mute">Every area is reviewed, then ranked: what to fix first, what comes next, and where the opportunity sits. Yours to keep, whether or not we work together.</p>
          </div>
          <Reveal className="lg:col-span-8" delay={0.08}>
            <AuditPreview />
          </Reveal>
        </div>
      </section>

      <section id="request" data-hide-cta className="scroll-mt-24 bg-paper py-28 md:py-36">
        <div className="container-x grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-16">
          <div className="md:col-span-4">
            <SectionLabel index="03">Request your audit</SectionLabel>
            <LineReveal className="font-display mt-8 text-display-sm leading-[1.05]" lines={["Two minutes now.", "Clarity for months."]} />
            <p className="mt-6 text-mute">Your website is the only extra detail we need. Everything else helps us tailor the review.</p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <EnquiryForm intent="audit" submitLabel="Request my free audit" />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-28 md:py-36">
        <div className="container-x grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-14">
          <div className="md:col-span-4"><SectionLabel>Questions</SectionLabel></div>
          <div className="md:col-span-8"><Faq items={faqs} /></div>
        </div>
      </section>
    </>
  );
}
