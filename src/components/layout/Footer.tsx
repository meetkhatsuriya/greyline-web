import Link from "next/link";
import Logo from "@/components/brand/Logo";
import DubaiTime from "./DubaiTime";
import { services } from "@/content/services";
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
        ...socials.map(([label, href]) => ({ label, href: href as string })),
      ],
    },
  ];

  return (
    <footer data-hide-cta className="bg-[#161616] text-ink">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.2fr_repeat(4,1fr)]">
        <div className="flex flex-col justify-between gap-8">
          <Link href="/" aria-label="Greyline Web, home" className="w-fit">
            <Logo variant="wordmark" className="h-8 w-auto md:h-9" />
          </Link>
          <div className="space-y-1 text-sm text-stone">
            <p>Remote-first from Dubai</p>
            <p><DubaiTime /></p>
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="eyebrow mb-5 text-stone">{c.title}</p>
            <ul className="space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...ext(l.href)}
                    {...(l.href === bookingHref && bookingIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    {...(l.track ? { "data-track": l.track, "data-track-label": "footer" } : {})}
                    className="link-underline text-ash hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-[#262626] py-6 text-xs text-stone sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.legalName}</p>
        <p>Design. Build. Launch.</p>
      </div>
    </footer>
  );
}
