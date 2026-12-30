"use client";

import { useSyncExternalStore } from "react";
import ThemedSelect from "@/components/ui/ThemedSelect";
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
      <span data-currency-switcher suppressHydrationWarning>
        <ThemedSelect
          value={cur}
          onChange={(v) => setCurrency(v as Cur)}
          ariaLabel="Currency"
          align="right"
          listClassName="w-[min(16rem,calc(100vw-2.5rem))] font-sans"
          className="min-h-11 rounded-full border border-line bg-transparent py-1.5 pl-3 pr-2.5 font-mono text-[16px] text-ink outline-none transition-colors duration-[360ms] hover:border-stone focus-visible:border-ink active:scale-[0.98] md:min-h-10 md:text-xs"
          options={CURRENCIES.map((c) => ({ value: c, label: `${c} · ${CURRENCY_NAME[c]}`, display: c }))}
        />
      </span>
    </label>
  );
}
