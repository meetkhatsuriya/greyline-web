"use client";

import { useEffect, useId, useRef, useState } from "react";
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
  const [shift, setShift] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ text: "", at: 0 });

  function openList(fromIndex = selectedIndex) {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      const spaceBelow = window.innerHeight - rect.bottom;
      setDropUp(spaceBelow < 320 && rect.top > spaceBelow);
      /* Right-aligned lists (currency pill) shift right instead of
         leaving the viewport on narrow phones. */
      setShift(align === "right" ? Math.max(0, 8 - (rect.right - 256)) : 0);
    }
    setActiveIndex(fromIndex);
    setOpen(true);
  }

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
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Keep the active option visible while arrowing through a long list.
  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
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

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          data-lenis-prevent
          data-drop-up={dropUp}
          style={shift ? { translate: `${shift}px 0` } : undefined}
          className={`themed-select-list absolute z-[80] max-h-[min(18rem,calc(100svh-6rem))] min-w-full max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-xl border border-line bg-bone py-1.5 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.65)] ${
            align === "right" ? "right-0" : "left-0"
          } ${dropUp ? "bottom-full mb-2" : "top-full mt-2"} ${listClassName}`}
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
        </ul>
      )}
    </div>
  );
}
