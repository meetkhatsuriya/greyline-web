"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { startWebsiteHref } from "@/lib/site";

/**
 * A pill that appears once the visitor scrolls past the first screen, like a studio's "book a call" button.
 * It steps aside while a form or the footer is on screen ([data-hide-cta]), so it never covers them.
 * The observer rebinds on every route change, and show/hide uses hysteresis
 * so it cannot flicker at one threshold.
 */
export default function FloatingCta() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() =>
        setPastHero((was) => (was ? window.scrollY > window.innerHeight * 0.75 : window.scrollY > window.innerHeight * 0.9)),
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setBlocked(visible.size > 0);
    });
    const raf = requestAnimationFrame(() => {
      document.querySelectorAll("[data-hide-cta]").forEach((el) => io.observe(el));
    });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      setBlocked(false);
    };
  }, [pathname]);

  const show = pastHero && !blocked;
  return (
    <Link
      href={startWebsiteHref}
      data-track="cta_click"
      data-track-label="floating_start_website"
      aria-hidden={!show}
      tabIndex={show ? undefined : -1}
      className={`fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-[calc(1.25rem+env(safe-area-inset-right,0px))] z-40 inline-flex min-h-11 items-center rounded-full bg-ink px-6 py-3.5 text-[0.8rem] font-medium tracking-wide text-paper shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] transition-[translate,opacity,scale] duration-[360ms] ease-[cubic-bezier(.16,1,.3,1)] hover:scale-[1.04] active:scale-[0.98] active:duration-[140ms] motion-reduce:transition-opacity md:bottom-[calc(2rem+env(safe-area-inset-bottom,0px))] md:right-[calc(2rem+env(safe-area-inset-right,0px))] ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
      Start your website
    </Link>
  );
}
