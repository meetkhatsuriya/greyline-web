"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

export type ThemedSelectOption = {
  value: string;
  label: string;
  /** Shorter text shown in the closed control, if different from the list label. */
  display?: string;
};

type Props = {
  id?: string;
  /** When set, a hidden input carries the value so FormData keeps working. */
  name?: string;
  options: ThemedSelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  /** Classes for the closed control (underline field, pill, ...). */
  className?: string;
  /** Align the open list to the right edge (small pill controls). */
  align?: "left" | "right";
  listClassName?: string;
};

/**
 * Accessible themed dropdown (button + listbox).
 *
 * Native <select> popups are drawn by the OS: on Windows Chrome the list is
 * white while this site's text is near-white, so options were unreadable.
 * This control renders the list in the Greyline palette on every platform,
 * with full keyboard support (arrows, Home/End, PageUp/PageDown, typeahead,
 * Enter/Space, Escape) and a hidden input for form submission.
 */
export default function ThemedSelect({
  id,
  name,
  options,
  value: controlledValue,
  defaultValue = "",
  onChange,
  ariaLabel,
  ariaLabelledBy,
  className = "",
  align = "left",
  listClassName = "",
}: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const listId = `${id ?? uid}-listbox`;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue ?? internalValue;
  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const selected = options[selectedIndex];

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(selectedIndex);
  const [dropUp, setDropUp] = useState(false);
  /* The open list is portalled to <body> and fixed-positioned. Rendered in
     place, it inherits ancestor stacking contexts: the currency switcher
     sits inside a Reveal (transform/filter) and the pricing cards below are
     later Reveal siblings, so the cards painted over the list despite its
     z-index. A body-level portal escapes every ancestor context. */
  const [coords, setCoords] = useState<{ left: number; top: number; minWidth: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ text: "", at: 0 });

  function openList(fromIndex = selectedIndex) {
    setCoords(null);
    setActiveIndex(fromIndex);
    setOpen(true);
  }

  /* Measure the button and the rendered list, then place the list fixed in
     the viewport: aligned to the button, clamped inside 8px viewport
     margins (320px phones included), flipped above the button when there
     is not enough room below. Runs before paint and again on scroll/resize
     so the list tracks its button under Lenis/native scrolling. */
  const place = useCallback(() => {
    const button = buttonRef.current;
    const list = listRef.current;
    if (!button || !list) return;
    const rect = button.getBoundingClientRect();
    const width = list.offsetWidth;
    const height = list.offsetHeight;
    const margin = 8;
    const gap = 8;
    let left = align === "right" ? rect.right - width : rect.left;
    left = Math.min(Math.max(left, margin), Math.max(margin, window.innerWidth - margin - width));
    const spaceBelow = window.innerHeight - rect.bottom - gap - margin;
    const spaceAbove = rect.top - gap - margin;
    const up = height > spaceBelow && spaceAbove > spaceBelow;
    const top = up
      ? Math.max(margin, rect.top - gap - height)
      : Math.min(rect.bottom + gap, Math.max(margin, window.innerHeight - margin - height));
    setDropUp(up);
    setCoords((prev) =>
      prev && prev.left === left && prev.top === top && prev.minWidth === rect.width
        ? prev
        : { left, top, minWidth: rect.width },
    );
  }, [align]);

  useLayoutEffect(() => {
    if (open) place();
  }, [open, place]);

  useEffect(() => {
    if (!open) return;
    let raf = 0;
    const onMove = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(place);
    };
    window.addEventListener("scroll", onMove, { capture: true, passive: true });
    window.addEventListener("resize", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onMove, { capture: true });
      window.removeEventListener("resize", onMove);
    };
  }, [open, place]);

  function choose(index: number) {
    const option = options[index];
    if (!option) return;
    if (controlledValue === undefined) setInternalValue(option.value);
    onChange?.(option.value);
    setOpen(false);
    buttonRef.current?.focus();
  }

  // Close on outside pointer down.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!rootRef.current?.contains(target) && !listRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Keep the active option visible while arrowing through a long list.
  useEffect(() => {
    if (!open) return;
    const list = listRef.current;
    const option = list?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`);
    if (list && option) {
      /* Scroll the list itself only; scrollIntoView would also scroll the
         page now that the list is fixed in a body portal. */
      const top = option.offsetTop;
      const bottom = top + option.offsetHeight;
      if (top < list.scrollTop) list.scrollTop = top;
      else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
    }
  }, [open, activeIndex]);

  function onKeyDown(e: React.KeyboardEvent) {
    const last = options.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (open) setActiveIndex((i) => Math.min(last, i + 1));
        else openList(Math.min(last, selectedIndex + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (open) setActiveIndex((i) => Math.max(0, i - 1));
        else openList(Math.max(0, selectedIndex - 1));
        break;
      case "Home":
        e.preventDefault();
        if (open) setActiveIndex(0);
        else openList(0);
        break;
      case "End":
        e.preventDefault();
        if (open) setActiveIndex(last);
        else openList(last);
        break;
      case "PageDown":
        if (open) {
          e.preventDefault();
          setActiveIndex((i) => Math.min(last, i + 5));
        }
        break;
      case "PageUp":
        if (open) {
          e.preventDefault();
          setActiveIndex((i) => Math.max(0, i - 5));
        }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(activeIndex);
        else openList();
        break;
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
        }
        break;
      case "Tab":
        setOpen(false);
        break;
      default: {
        // Typeahead: jump to the next option starting with the typed text.
        if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
        const now = Date.now();
        const buffer = now - typeahead.current.at < 700 ? typeahead.current.text + e.key : e.key;
        typeahead.current = { text: buffer, at: now };
        const start = open ? activeIndex + 1 : selectedIndex + 1;
        const ordered = [...options.slice(start), ...options.slice(0, start)];
        const hit = ordered.find((o) => o.label.toLowerCase().startsWith(buffer.toLowerCase()));
        if (hit) {
          e.preventDefault();
          const index = options.indexOf(hit);
          if (open) setActiveIndex(index);
          else openList(index);
        }
      }
    }
  }

  const isPlaceholder = !value;

  return (
    <div ref={rootRef} className="relative">
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-activedescendant={open ? `${listId}-${activeIndex}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={`flex w-full cursor-pointer items-center justify-between gap-3 text-left ${className}`}
      >
        <span className={`truncate ${isPlaceholder ? "text-stone" : ""}`}>
          {selected?.display ?? selected?.label ?? ""}
        </span>
        <ChevronDown
          aria-hidden
          className={`h-4 w-4 shrink-0 text-stone transition-transform duration-[220ms] ease-[cubic-bezier(.16,1,.3,1)] ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open &&
        createPortal(
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          data-lenis-prevent
          data-drop-up={dropUp}
          style={
            coords
              ? { left: coords.left, top: coords.top, minWidth: coords.minWidth }
              : { left: 0, top: 0, visibility: "hidden" as const }
          }
          className={`themed-select-list fixed z-[70] max-h-[min(18rem,calc(100svh-6rem))] max-w-[calc(100vw-1rem)] overflow-y-auto overscroll-contain rounded-xl border border-line bg-bone py-1.5 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.65)] ${listClassName}`}
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === activeIndex;
            return (
              <li
                key={`${option.value}-${option.label}`}
                id={`${listId}-${index}`}
                data-index={index}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => choose(index)}
                className={`flex min-h-11 cursor-pointer items-center justify-between gap-4 px-4 py-2.5 text-base leading-snug transition-colors duration-150 ${
                  isActive ? "bg-[#242424] text-ink" : "text-ash"
                } ${isSelected ? "font-medium text-ink" : ""} ${option.value === "" ? "text-stone" : ""}`}
              >
                <span>{option.label}</span>
                {isSelected && option.value !== "" && <Check aria-hidden className="h-4 w-4 shrink-0" />}
              </li>
            );
          })}
        </ul>,
        document.body,
        )}
    </div>
  );
}
