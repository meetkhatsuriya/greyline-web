"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Card label disc only. The native cursor is used everywhere else, so
 * there is no lagging ring around the pointer and no custom cursor over
 * links, buttons, dropdowns, sliders or form fields.
 *
 * Over project and template cards the disc follows the pointer exactly,
 * with no lerp, and CSS hides the native cursor only on those cards.
 * Scrolling with a stationary pointer rechecks what is under it, so the
 * label cannot get stuck when content moves beneath the mouse.
 */
export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    setLabel("");
  }, [pathname]);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let enabled = finePointer.matches && !reducedMotion.matches;
    let x = -100;
    let y = -100;
    let hasPointer = false;
    let currentLabel = "";
    let scrollFrame = 0;

    const setNextLabel = (next: string) => {
      if (next === currentLabel) return;
      currentLabel = next;
      setLabel(next);
    };

    const place = () => {
      if (ref.current) {
        ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
    };

    const labelAtPointer = () => {
      if (!enabled || !hasPointer) return "";
      const target = document.elementFromPoint(x, y);
      if (!(target instanceof Element)) return "";
      if (
        target.closest(
          "input, textarea, select, [contenteditable='true'], [role='combobox'], [role='listbox'], [role='option']",
        )
      ) {
        return "";
      }
      if (target.closest("[data-cursor='buy']")) return "Buy";
      if (target.closest("[data-cursor='view']")) return "View";
      return "";
    };

    const update = () => {
      place();
      setNextLabel(labelAtPointer());
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        hasPointer = false;
        setNextLabel("");
        return;
      }
      x = event.clientX;
      y = event.clientY;
      hasPointer = true;
      update();
    };

    const scroll = () => {
      if (!hasPointer || scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        update();
      });
    };

    const hide = () => {
      hasPointer = false;
      setNextLabel("");
    };

    const syncEnabled = () => {
      enabled = finePointer.matches && !reducedMotion.matches;
      if (!enabled) hide();
      else update();
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true, capture: true });
    window.addEventListener("resize", scroll, { passive: true });
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("pointercancel", hide);
    finePointer.addEventListener("change", syncEnabled);
    reducedMotion.addEventListener("change", syncEnabled);

    return () => {
      cancelAnimationFrame(scrollFrame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("scroll", scroll, { capture: true });
      window.removeEventListener("resize", scroll);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointercancel", hide);
      finePointer.removeEventListener("change", syncEnabled);
      reducedMotion.removeEventListener("change", syncEnabled);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      data-custom-cursor
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-full border border-black/10 bg-white shadow-[0_10px_30px_rgb(0_0_0/0.35)] transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-none ${
          label ? "scale-100 opacity-100" : "scale-75 opacity-0"
        }`}
      >
        {label && (
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-black">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
