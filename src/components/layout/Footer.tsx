import Link from "next/link";
import Logo from "@/components/brand/Logo";
import DubaiTime from "./DubaiTime";
import { services } from "@/content/services";
import { portfolio, portfolioCountries } from "@/content/portfolio";
import { bookingHref, bookingIsExternal, site, startWebsiteHref, whatsappHref } from "@/lib/site";

const ext = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

export default function Footer() {
  const socials = (
    [
      ["Instagram", site.social.instagram],
      ["LinkedIn", site.social.linkedin],
      ["X", site.social.x],
      ["YouTube", site.social.youtube],
    ] as const
  ).filter(([, href]) => Boolean(href));

  const cols: { title: string; links: { label: string; href: string; track?: string }[] }[] = [
    { title: "Services", links: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
    {
      title: "Studio",
      links: [
        { label: "Work", href: "/work" },
        { label: "Notion Templates", href: "/templates" },
        { label: "Pricing", href: "/pricing" },
        { label: "About Greyline", href: "/about" },
        { label: "Free growth audit", href: "/growth-audit" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "Start your website", href: startWebsiteHref, track: "cta_click" },
        { label: "Book a 30 min call", href: bookingHref, track: "discovery_call_click" },
        ...(site.contact.email ? [{ label: site.contact.email, href: `mailto:${site.contact.email}`, track: "email_click" }] : []),
        ...(whatsappHref ? [{ label: "WhatsApp", href: whatsappHref, track: "whatsapp_click" }] : []),
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms and Conditions", href: "/terms" },
      ],
    },
  ];

  return (
    <footer data-hide-cta className="grain overflow-hidden border-t border-line bg-bone text-ink">
      <div className="container-x relative z-[2] grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.2fr_repeat(4,1fr)] lg:gap-8 xl:gap-12">
        <div className="flex flex-col justify-between gap-8">
          <Link href="/" aria-label="Greyline Web, home" className="flex min-h-11 w-fit items-center">
            <Logo variant="wordmark" className="h-8 w-auto md:h-9" />
          </Link>
          <div className="space-y-4">
            <p className="max-w-xs text-sm leading-relaxed text-mute">
              Websites, Shopify stores and growth systems, designed and built in Dubai for brands worldwide.
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-stone">
              {portfolio.length} live websites across {portfolioCountries.length} countries. Scope, price and launch date are agreed in writing before work starts.
            </p>
            <div className="space-y-1 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-stone">
              <p>Remote-first · Dubai</p>
              <p><DubaiTime /></p>
            </div>
            {socials.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Greyline Web on social media">
                {socials.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Greyline Web on ${label}`}
                      className="flex h-11 items-center rounded-full border border-line px-4 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ash transition-colors duration-[360ms] hover:border-ink hover:bg-ink hover:text-paper active:scale-[0.98]"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="eyebrow mb-5 text-stone">{c.title}</p>
            <ul className="text-sm">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...ext(l.href)}
                    {...(l.href === bookingHref && bookingIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(l.track ? { "data-track": l.track, "data-track-label": "footer" } : {})}
                    className="link-underline flex min-h-11 items-center text-ash [overflow-wrap:anywhere] hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-x relative z-[2] flex flex-col gap-2 border-t border-line py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.legalName}</p>
        <p className="font-mono uppercase tracking-[0.14em]">Design. Build. Launch.</p>
        <a href="#main" className="link-underline inline-flex min-h-11 w-fit items-center font-mono uppercase tracking-[0.14em] text-ash hover:text-ink">
          Back to top &uarr;
        </a>
      </div>
    </footer>
  );
}
