import PageHero from "@/components/sections/PageHero";
import WorkGrid from "@/components/sections/WorkGrid";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { portfolio } from "@/content/portfolio";
import { pageMeta } from "@/lib/metadata";
import { startWebsiteHref } from "@/lib/site";

export const metadata = pageMeta({
  title: "Work: Websites We've Designed and Built",
  description: `${portfolio.length} live websites and Shopify stores designed and built by Greyline Web for brands in the UAE, India, the UK, Europe and Australia.`,
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero lines={["Our work"]} intro={`${portfolio.length} websites and Shopify stores, built and live. Open any project to see it working.`} />
      <section id="all-projects" className="scroll-mt-24 bg-paper pb-32">
        <div className="mx-auto max-w-[1200px] px-5 md:px-10">
          <WorkGrid />
        </div>
      </section>
      <section className="grain section-y overflow-hidden border-t border-line bg-paper text-center">
        <Reveal className="container-x relative z-[2]">
          <h2 className="font-display text-display-sm">Your brand could be next.</h2>
          <p className="mx-auto mt-4 max-w-md text-ash">Custom website or Shopify store, live in about a week.</p>
          <div className="mt-8 flex justify-center">
            <Button href={startWebsiteHref}>Start your website</Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
