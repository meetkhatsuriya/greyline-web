"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import Logo from "@/components/brand/Logo";
import { nav, site, startWebsiteHref, whatsappHref } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    /* Hysteresis: an 8px accumulated move past 320px, so Lenis momentum
       does not jitter the header on every 1px direction change. */
    if (!open && y > 320 && y - prev > 8) setHidden(true);
    else if (y < prev - 8 || y <= 320) setHidden(false);
    setScrolled(y > 24);
  });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:flex focus:min-h-11 focus:items-center focus:rounded focus:bg-paper focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <motion.header
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: reduce ? 0 : 0.56, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 text-ink transition-[background-color,border-color] duration-[360ms] ${
          scrolled && !open
            ? "border-b border-line bg-paper/75 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div
          className={`container-x flex items-center justify-between gap-6 transition-[height] duration-[350ms] ease-[cubic-bezier(.16,1,.3,1)] ${
            scrolled ? "h-16 md:h-[4.5rem]" : "h-20 md:h-24"
          }`}
        >
          <Link href="/" aria-label="Greyline Web, home" className="relative z-10 flex min-h-11 min-w-11 shrink-0 items-center">
            <Logo variant="mark" className="h-9 w-auto md:h-10" />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`link-underline inline-flex min-h-11 items-center pb-1 text-[0.82rem] tracking-wide ${isActive(item.href) ? "bg-[length:100%_1px]" : ""}`}
                    aria-current={isActive(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={startWebsiteHref}
              data-track="cta_click"
              data-track-label="header_start_website"
              className="btn-sweep group hidden min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.78rem] font-medium uppercase tracking-[0.12em] text-paper transition-[color,scale] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] active:scale-[0.98] active:duration-[140ms] [--sweep:var(--color-carbon)] lg:inline-flex"
            >
              Start your website
              <span aria-hidden className="transition-transform duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5">
                &#8599;
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-10 flex h-11 w-11 items-center justify-center transition-[scale] duration-[140ms] active:scale-[0.94] lg:hidden"
            >
              <span className="relative block h-3 w-7">
                <span className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`absolute left-0 top-3 h-px w-full bg-current transition-transform duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: reduce ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: reduce ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)", transition: { duration: reduce ? 0 : 0.55, ease: [0.76, 0, 0.24, 1] } }}
            transition={{ duration: reduce ? 0 : 0.8, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
            className="theme-dark fixed inset-0 z-[45] flex flex-col overflow-y-auto overscroll-contain bg-paper text-ink lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col pt-28">
              <ul className="border-t border-line-dark">
                {[{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: "/contact" }].map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-line-dark">
                    <motion.div
                      initial={{ y: reduce ? "0%" : "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.15 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link href={item.href} className="flex items-center justify-between py-4">
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[0.68rem] text-stone [font-variant-numeric:tabular-nums]">{String(i + 1).padStart(2, "0")}</span>
                          <span className={`font-display text-[1.75rem] leading-none ${isActive(item.href) ? "text-ink" : "text-ink/90"}`}>{item.label}</span>
                        </span>
                        <span aria-hidden className="text-stone">&rarr;</span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : 0.45 }}
              className="container-x flex flex-col gap-5 pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))] pt-6 text-sm text-ash"
            >
              <Link href={startWebsiteHref} className="flex items-center justify-center rounded-full bg-ink py-4 text-[0.8rem] font-medium uppercase tracking-[0.12em] text-paper" data-track="cta_click" data-track-label="menu_start_website">
                Start your website
              </Link>
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <Link href="/growth-audit" className="inline-flex min-h-11 items-center text-ink">Free growth audit &rarr;</Link>
                {site.contact.email && <a href={`mailto:${site.contact.email}`} data-track="email_click" className="inline-flex min-h-11 items-center [overflow-wrap:anywhere]">{site.contact.email}</a>}
                {whatsappHref && <a href={whatsappHref} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" className="inline-flex min-h-11 items-center">WhatsApp</a>}
                <span className="text-stone">Remote-first · Dubai</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
