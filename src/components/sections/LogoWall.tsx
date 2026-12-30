import Image from "next/image";
import type { PortfolioItem } from "@/content/portfolio";
import { clientLogoAspect } from "@/content/clientLogos";

/** Optical sizing: wide wordmarks get shorter, compact marks taller, so every logo carries similar visual weight. */
function logoSize(aspect: number) {
  const area = 4600;
  let h = Math.sqrt(area / aspect);
  if (aspect < 2) h *= 1.18; // compact marks carry fine detail; give them a little more room
  h = Math.min(Math.max(h, 20), 72);
  let w = h * aspect;
  if (w > 260) {
    w = 260;
    h = w / aspect;
  }
  return { w: Math.round(w), h: Math.round(h) };
}

function Rail({ items, reverse = false, speed }: { items: PortfolioItem[]; reverse?: boolean; speed: string }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden">
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[12%] bg-gradient-to-r from-paper to-transparent" />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[12%] bg-gradient-to-l from-paper to-transparent" />
      <ul
        className="logo-rail flex w-max items-center motion-reduce:animate-none"
        data-reverse={reverse}
        style={{ ["--rail-speed" as string]: speed }}
      >
        {row.map((p, i) => {
          const { w, h } = logoSize(clientLogoAspect[p.slug] ?? 3);
          const clone = i >= items.length;
          return (
            <li key={`${p.slug}-${i}`} className="flex shrink-0 items-center" aria-hidden={clone || undefined}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={clone ? -1 : undefined}
                data-track="client_logo_click"
                data-track-label={p.slug}
                title={p.name}
                // No per-logo hover effect: logos move under a stationary cursor,
                // so hover scale/colour would flicker from logo to logo and
                // repaint the moving rail. Keyboard focus still highlights.
                className="flex h-24 items-center px-8 opacity-60 grayscale transition-opacity duration-[360ms] focus-visible:opacity-100 focus-visible:grayscale-0 motion-reduce:transition-none md:h-28 md:px-12"
              >
                <Image src={`/clients/${p.slug}.webp`} alt={clone ? "" : p.name} width={w} height={h} style={{ width: w, height: "auto", maxWidth: "62vw", aspectRatio: `${w} / ${h}` }} />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Two slow rails of client logos moving in opposite directions. Hover never pauses them; keyboard focus does. */
export default function LogoWall({ items }: { items: PortfolioItem[] }) {
  const withLogos = items.filter((p) => p.slug in clientLogoAspect);
  const half = Math.ceil(withLogos.length / 2);
  return (
    <div className="logo-wall flex flex-col gap-1 md:gap-2" aria-label="Clients we have built websites for">
      <Rail items={withLogos.slice(0, half)} speed="75s" />
      <Rail items={withLogos.slice(half)} speed="85s" reverse />
    </div>
  );
}
