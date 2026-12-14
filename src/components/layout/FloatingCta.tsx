"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { startWebsiteHref } from "@/lib/site";

/**
 * A pill that appears once the visitor scrolls past the first screen, like a studio's "book a call" button.
 * It steps aside while a form or the footer is on screen ([data-hide-cta]), so it never covers them.
 */
export default function FloatingCta() {
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setPastHero(window.scrollY > window.innerHeight * 0.9));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setBlocked(visible.size > 0);
    });
    document.querySelectorAll("[data-hide-cta]").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const show = pastHero && !blocked;
  return (
    <Link
      href={startWebsiteHref}
      data-track="cta_click"
      data-track-label="floating_start_website"
      aria-hidden={!show}
      tabIndex={show ? undefined : -1}
      className={`fixed bottom-5 right-5 z-40 rounded-full bg-ink px-6 py-3.5 text-[0.8rem] font-medium tracking-wide text-paper shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] transition-all duration-500 hover:scale-[1.04] md:bottom-8 md:right-8 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
      Start your website
    </Link>
  );
}
