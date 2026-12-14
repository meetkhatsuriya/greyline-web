"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { startWebsiteHref } from "@/lib/site";

/** A pill that appears once the visitor scrolls past the first screen, like a studio's "book a call" button. */
export default function FloatingCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Link
      href={startWebsiteHref}
      data-track="cta_click"
      data-track-label="floating_start_website"
      aria-hidden={!show}
      tabIndex={show ? undefined : -1}
      className={`fixed bottom-5 right-5 z-40 rounded-full bg-ink px-6 py-3.5 text-[0.8rem] font-medium tracking-wide text-paper shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] transition-all duration-500 hover:scale-[1.04] md:bottom-auto md:right-8 md:top-28 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
    >
      Start your website
    </Link>
  );
}
