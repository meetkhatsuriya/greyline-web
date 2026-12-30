import PageHero from "@/components/sections/PageHero";
import ServicesList from "@/components/sections/ServicesList";
import WebsitePackages from "@/components/sections/WebsitePackages";
import LineReveal from "@/components/motion/LineReveal";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Services: Website Design and Development, Marketing and Automation",
  description: "Custom websites and Shopify stores delivered in about a week, plus digital marketing, lead generation, CRM and AI automation and analytics to grow them after launch.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero lines={["Our services"]} />

      <section className="bg-paper pb-28 md:pb-36">
        <div className="container-x">
          <p className="eyebrow text-ink">Services</p>
          <LineReveal className="font-display mt-4 text-display-md leading-[1.02]" lines={["Design. Build. Launch.", <span key="g" className="italic text-mute">Then grow.</span>]} />
          <Reveal delay={0.1} className="mt-6 max-w-xl text-ash">
            Websites are what we do first and do best. When you want more customers after launch, the same team handles the marketing, leads, CRM and AI automation.
          </Reveal>
          <div className="mt-16">
            <ServicesList />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-28 md:py-36">
        <div className="container-x">
          <p className="eyebrow text-ink">Website packages</p>
          <LineReveal className="font-display mt-4 mb-16 text-display-md leading-[1.02]" lines={["Fixed price.", <span key="w" className="italic text-mute">Live in about a week.</span>]} />
          <WebsitePackages />
          <div className="mt-14 flex flex-wrap items-center gap-6">
            <Button href="/pricing" variant="outline">See full pricing</Button>
            <p className="max-w-md text-sm leading-relaxed text-mute">
              Marketing, leads, AI automation, CRM and analytics are priced as monthly growth retainers or fixed-scope projects.{" "}
              <a href="/pricing#retainers" className="inline-flex min-h-11 items-center text-ink underline underline-offset-4">See retainers</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
