"use client";

import { useSyncExternalStore } from "react";
import { CURRENCIES, CURRENCY_NAME, convert, currencyForCountry, formatMoney, guessCountry, type Cur } from "@/lib/currency";

const KEY = "gl_currency";
const EVENT = "gl-currency-change";

function readCookie(name: string) {
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : undefined;
}

function detect(): Cur {
  try {
    const saved = localStorage.getItem(KEY) as Cur | null;
    if (saved && (CURRENCIES as readonly string[]).includes(saved)) return saved;
  } catch {}
  // Country from the hosting edge (set by middleware), then the browser's time zone.
  return currencyForCountry(readCookie("gl_country") ?? guessCountry());
}

let current: Cur | null = null;
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}
function getSnapshot(): Cur {
  if (!current) current = detect();
  return current;
}
const getServerSnapshot = (): Cur => "USD";

export function useCurrency() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setCurrency(c: Cur) {
  current = c;
  try {
    localStorage.setItem(KEY, c);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

/** A single price, shown in the visitor's currency. */
export function Price({ usd, id, className }: { usd: number; id?: string; className?: string }) {
  const cur = useCurrency();
  return (
    <span className={className} data-price-usd={usd} data-price-id={id} suppressHydrationWarning>
      {formatMoney(convert(usd, cur, id), cur)}
    </span>
  );
}

/** A price range such as a monthly retainer. */
export function PriceRange({ usd, plus, className }: { usd: [number, number]; plus?: boolean; className?: string }) {
  const cur = useCurrency();
  const lo = formatMoney(convert(usd[0], cur), cur);
  const hi = new Intl.NumberFormat(cur === "INR" ? "en-IN" : "en-US", { maximumFractionDigits: 0 }).format(convert(usd[1], cur));
  return (
    <span className={className} data-price-range={`${usd[0]},${usd[1]}`} data-price-plus={plus ? "1" : undefined} suppressHydrationWarning>
      {lo}–{hi}
      {plus ? "+" : ""}
    </span>
  );
}

/** Small "Prices in INR" control so visitors can switch currency. */
export function CurrencySwitcher({ className = "" }: { className?: string }) {
  const cur = useCurrency();
  return (
    <label className={`inline-flex items-center gap-2 text-xs text-stone ${className}`}>
      <span>Prices shown in</span>
      <span className="relative">
        <select
          value={cur}
          onChange={(e) => setCurrency(e.target.value as Cur)}
          data-currency-switcher
          aria-label="Currency"
          suppressHydrationWarning
          className="cursor-pointer appearance-none rounded-full border border-line bg-transparent py-1.5 pl-3 pr-7 font-mono text-[16px] text-ink outline-none md:text-xs transition-colors hover:border-stone focus-visible:border-ink"
        >
          {CURRENCIES.map((c) => (
            <option key={c} value={c} className="bg-paper text-ink">
              {c} · {CURRENCY_NAME[c]}
            </option>
          ))}
        </select>
        <span aria-hidden className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[0.6rem]">▾</span>
      </span>
    </label>
  );
}
