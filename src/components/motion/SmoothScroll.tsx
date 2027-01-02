"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Lenis smooth scrolling, tuned to feel attached to the scrubbed scroll
 * scenes (lerp mode rather than a restarted duration tween per wheel
 * notch). Native touch scrolling is left alone. Reduced-motion users get
 * native scrolling, and toggling the OS setting mid-session is honoured.
 * In-page anchors glide with a header offset, except the skip link.
 */
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let lenis: Lenis | null = null;

    const start = () => {
      if (mq.matches || lenis) return;
      lenis = new Lenis({ lerp: 0.16, smoothWheel: true, stopInertiaOnNavigate: true, autoToggle: true });
      lenisRef.current = lenis;
      const loop = (t: number) => {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
      lenisRef.current = null;
    };
    const onChange = () => (mq.matches ? stop() : start());
    start();
    mq.addEventListener("change", onChange);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute("href");
      if (!hash || hash === "#" || hash === "#main") return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", hash);
      if (lenisRef.current) lenisRef.current.scrollTo(target as HTMLElement, { offset: -96 });
      else (target as HTMLElement).scrollIntoView({ behavior: mq.matches ? "auto" : "smooth" });
    };
    document.addEventListener("click", onClick);

    return () => {
      mq.removeEventListener("change", onChange);
      document.removeEventListener("click", onClick);
      stop();
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash !== "#main") {
      const target = document.querySelector(hash);
      if (target) {
        lenisRef.current?.scrollTo(target as HTMLElement, { immediate: true, offset: -96 });
        return;
      }
    }
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
