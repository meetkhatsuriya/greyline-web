import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import EnquiryForm from "@/components/forms/EnquiryForm";
import DubaiTime from "@/components/layout/DubaiTime";
import { pageMeta } from "@/lib/metadata";
import { bookingIsExternal, site, whatsappHref } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact: Start Your Website",
  description: "Tell us about your website or Shopify store. Greyline Web replies within one business day with a scope, a fixed price and a launch date.",
  path: "/contact",
});

export default function ContactPage() {
  const direct = [
    ...(site.contact.email ? [{ label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}`, track: "email_click" }] : []),
    ...(whatsappHref ? [{ label: "WhatsApp", value: "Message us", href: whatsappHref, track: "whatsapp_click" }] : []),
    ...(bookingIsExternal && site.contact.bookingUrl ? [{ label: "Call", value: "Book a 30 min call", href: site.contact.bookingUrl, track: "discovery_call_click" }] : []),
  ];
  return (
    <>
      <PageHero lines={["Start your website"]} intro="Tell us a little about your business. We reply within one business day with a scope, a fixed price and a launch date." />
      <section id="enquiry" data-hide-cta className="scroll-mt-24 bg-paper pb-32">
        <div className="mx-auto max-w-[760px] px-6">
          <EnquiryForm intent="project" />

          <div className="mt-20 grid grid-cols-1 gap-8 border-t border-line pt-10 text-sm sm:grid-cols-3">
            {direct.map((d) => (
              <div key={d.label}>
                <p className="eyebrow text-stone">{d.label}</p>
                <a href={d.href} target={d.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" data-track={d.track} className="link-underline mt-2 inline-flex min-h-11 items-center text-ink [overflow-wrap:anywhere]">
                  {d.value}
                </a>
              </div>
            ))}
            <div>
              <p className="eyebrow text-stone">Local time in Dubai</p>
              <p className="mt-2 text-ink"><DubaiTime /></p>
            </div>
            <div>
              <p className="eyebrow text-stone">Not ready yet?</p>
              <Link href="/growth-audit" className="link-underline mt-2 inline-flex min-h-11 items-center text-ink [overflow-wrap:anywhere]">Get a free website audit</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
