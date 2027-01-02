import { useId, type ReactNode } from "react";

/*
 * Detailed template preview system.
 * Data rich and graphical, but calm: one Greyline design language,
 * aligned grid, readable labels, monochrome only. Every template has
 * four KPIs with context, a main chart with legend, a secondary
 * breakdown, a detailed table or board, progress indicators, an
 * insight callout and quick actions. Figures are the verified
 * labelled demo totals from each Notion build; example breakdowns
 * reconcile to those totals and are labelled demo data.
 * Preview mockups only, not screenshots.
 */

const ink = "text-[#141414]";
const muted = "text-[#6f6f6a]";
const card = "rounded-[1.1rem] border border-[#e7e7e0] bg-white shadow-[0_1px_2px_rgba(20,20,20,0.05),0_2px_6px_rgba(20,20,20,0.04),0_20px_40px_-28px_rgba(20,20,20,0.28)]";
const label = "font-mono text-[0.6rem] uppercase tracking-[0.13em] text-[#8a8a84]";
const shades = ["#141414", "#55554f", "#8a8a84", "#b8b8b0", "#d8d8d2", "#ecece7"];

/* Catmull-Rom to cubic bezier, for smooth premium chart lines. */
function smoothPath(pts: readonly (readonly [number, number])[]) {
  if (pts.length < 3) return `M ${pts.map(([x, y]) => `${x},${y}`).join(" L ")}`;
  let d = `M ${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const lo = Math.min(p1[1], p2[1]) - 5, hi = Math.max(p1[1], p2[1]) + 5;
    const clamp = (y: number) => Math.min(hi, Math.max(lo, y));
    const c1x = p1[0] + (p2[0] - p0[0]) / 8, c1y = clamp(p1[1] + (p2[1] - p0[1]) / 8);
    const c2x = p2[0] - (p3[0] - p1[0]) / 8, c2y = clamp(p2[1] - (p3[1] - p1[1]) / 8);
    d += ` C ${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

/* Round an axis maximum up to a clean tick value: 21.7 -> 25, 86.5 -> 100. */
function niceMax(v: number) {
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / pow;
  const step = n <= 1 ? 1 : n <= 1.25 ? 1.25 : n <= 1.6 ? 1.6 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 3.2 ? 3.2 : n <= 4 ? 4 : n <= 5 ? 5 : n <= 6.5 ? 6.5 : n <= 8 ? 8 : 10;
  return step * pow;
}

function Shell({
  eyebrow, title, nav, actions, modules, period = "Demo period", children,
}: {
  eyebrow: string; title: string; nav: string[]; actions: string[]; modules?: string; period?: string; children: ReactNode;
}) {
  return (
    <div className={`rounded-[1.4rem] border border-[#e0e0d8] bg-[linear-gradient(180deg,#fdfdfc_0%,#f7f7f3_100%)] p-4 shadow-[0_1px_2px_rgba(20,20,20,0.06),0_30px_70px_-35px_rgba(20,20,20,0.45)] [font-variant-numeric:tabular-nums] ${ink} sm:p-7`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={label}>{eyebrow}</p>
          <p className="font-display mt-1.5 text-[1.6rem] leading-[1.08] tracking-[-0.01em] sm:text-[1.95rem]">{title}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          <span className="rounded-full border border-[#e0e0da] bg-white px-2.5 py-1.5 text-[0.72rem] font-medium text-[#55554f]" aria-hidden>
            {period} <span className="text-[#b8b8b0]">▾</span>
          </span>
          <span className="rounded-full border border-[#d8d8d2] bg-white px-2.5 py-1.5 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[#6f6f6a]">
            Preview · Demo data
          </span>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-1.5 border-y border-[#ebebe5] py-3" aria-hidden>
        {nav.map((item, i) => (
          <span key={item} className={`rounded-full px-2.5 py-1.5 text-[0.74rem] leading-none ${i === 0 ? "bg-[#141414] text-white" : "border border-[#e0e0da] bg-white text-[#55554f]"}`}>
            {item}
          </span>
        ))}
        <span className="mx-1 hidden h-4 w-px bg-[#e0e0da] sm:block" />
        {actions.map((a, i) => (
          <span key={a} className={`rounded-full px-3 py-1.5 text-[0.74rem] font-medium leading-none ${i === 0 ? "bg-[#141414] text-white shadow-sm" : "bg-[#f0f0eb] text-[#141414]"}`}>
            + {a}
          </span>
        ))}
      </div>
      <div className="mt-5 space-y-4">{children}</div>
      {modules && (
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#e8e8e2] pt-3.5">
          <span className={label}>Inside the template</span>
          <span className="text-[0.76rem] leading-relaxed text-[#55554f]">{modules}</span>
        </div>
      )}
    </div>
  );
}

type Kpi = [string, string, string, (number[] | number)?];

function Spark({ values, wide = false }: { values: number[]; wide?: boolean }) {
  const gid = useId().replace(/:/g, "");
  const max = Math.max(...values), min = Math.min(...values);
  const W = wide ? 160 : 72, H = wide ? 34 : 26;
  const pts = values.map((v, i) => [
    4 + (i / (values.length - 1)) * (W - 10),
    H - 4 - ((v - min) / Math.max(1e-9, max - min)) * (H - 10),
  ] as const);
  const d = smoothPath(pts);
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" className={wide ? "h-9 w-full" : "h-7 w-20 shrink-0"} aria-hidden>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141414" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#141414" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L ${last[0]},${H - 1} L ${pts[0][0]},${H - 1} Z`} fill={`url(#${gid})`} />
      <path d={d} fill="none" stroke="#141414" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <circle cx={last[0]} cy={last[1]} r="2.6" fill="#141414" stroke="#fff" strokeWidth="1.2" />
    </svg>
  );
}

function Ring({ value }: { value: number }) {
  const r = 11, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 28 28" className="h-8 w-8 shrink-0 -rotate-90" aria-hidden>
      <circle cx="14" cy="14" r={r} fill="none" stroke="#e4e4dc" strokeWidth="3.6" />
      <circle cx="14" cy="14" r={r} fill="none" stroke="#141414" strokeWidth="3.6" strokeLinecap="round"
        strokeDasharray={`${(Math.min(100, value) / 100) * c} ${c}`} />
    </svg>
  );
}

function Kpis({ items }: { items: Kpi[] }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
      {items.map(([k, v, note, viz]) => (
        <div key={k} className={`${card} flex min-w-0 flex-col p-4 sm:p-5`}>
          <div className="flex items-start justify-between gap-2">
            <p className={label}>{k}</p>
            {typeof viz === "number" ? <Ring value={viz} /> : null}
          </div>
          <p className="mt-2 truncate text-[1.12rem] font-semibold leading-none tracking-[-0.02em] sm:text-[1.5rem]">{v}</p>
          <p className={`mt-2 text-[0.76rem] leading-snug ${muted}`}>{note}</p>
          <div className="mt-auto pt-3.5" aria-hidden>
            {Array.isArray(viz) ? (
              <Spark values={viz} wide />
            ) : typeof viz === "number" ? (
              <div className="flex h-8 items-center">
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#f0f0eb]">
                  <div className="h-full rounded-full bg-[linear-gradient(90deg,#55554f,#141414)]" style={{ width: `${Math.min(100, viz)}%` }} />
                </div>
              </div>
            ) : (
              <div className="flex h-8 items-center">
                <div className="h-2 w-full rounded-full bg-[#f0f0eb]" />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function Panel({ title, sub, children, className = "" }: { title: string; sub?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`${card} min-w-0 p-4 sm:p-5 ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-b border-[#f0f0eb] pb-3">
        <h3 className="text-[0.92rem] font-semibold tracking-[-0.01em]">{title}</h3>
        {sub && <p className="text-[0.7rem] text-[#8a8a84]">{sub}</p>}
      </div>
      <div className="mt-3.5">{children}</div>
    </section>
  );
}

function Insight({ points, children }: { points?: string[]; children?: ReactNode }) {
  return (
    <div className="rounded-[1.1rem] bg-[linear-gradient(135deg,#1c1c1c_0%,#101010_60%,#1a1a18_100%)] p-4 text-white shadow-[0_24px_48px_-28px_rgba(20,20,20,0.8)] ring-1 ring-white/10 sm:p-6">
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/55">What this tells you</p>
      {points ? (
        <ul className="mt-2.5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {points.map((pt, i) => (
            <li key={pt} className="flex gap-3 text-[0.86rem] leading-relaxed text-white/90">
              <span aria-hidden className="font-mono text-[0.68rem] leading-[1.9] text-white/45">{String(i + 1).padStart(2, "0")}</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-[0.84rem] leading-relaxed text-white/90">{children}</p>
      )}
    </div>
  );
}

function Legend({ items }: { items: string[] }) {
  return (
    <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1">
      {items.map((item, i) => (
        <span key={item} className="flex items-center gap-1.5 text-[0.72rem] text-[#55554f]">
          <span aria-hidden className="h-2.5 w-2.5 rounded-[3px]" style={{ background: shades[i] }} />
          {item}
        </span>
      ))}
    </div>
  );
}

/* Grouped vertical bars, two series, with value axis labels. */
function GroupedBars({ labels, a, b, aName, bName, unit = "", compact = false }: {
  labels: string[]; a: number[]; b: number[]; aName: string; bName: string; unit?: string; compact?: boolean;
}) {
  const max = Math.max(...a, ...b);
  return (
    <div>
      <Legend items={[aName, bName]} />
      <div className="relative">
        {[1, 0.75, 0.5, 0.25].map((f) => (
          <div key={f} aria-hidden className="absolute inset-x-0 border-t border-[#f2f2ee]" style={{ bottom: `${f * 100}%` }}>
            <span className="absolute -top-2 right-0 bg-white pl-1.5 text-[0.62rem] text-[#b8b8b0]">{unit}{Math.round(niceMax(max) * f).toLocaleString()}</span>
          </div>
        ))}
        <div className={`relative flex ${compact ? "h-16" : "h-32"} items-end gap-3 sm:gap-5`} aria-hidden>
          {labels.map((l, i) => (
            <div key={l} className="flex flex-1 items-end justify-center gap-1 self-stretch">
              <div className="w-full max-w-6 rounded-t-[5px] bg-[linear-gradient(180deg,#2b2b2b,#141414)]" style={{ height: `${Math.max(3, (a[i] / niceMax(max)) * 100)}%` }} />
              <div className="w-full max-w-6 rounded-t-[5px] bg-[linear-gradient(180deg,#dcdcd4,#c4c4ba)]" style={{ height: `${Math.max(3, (b[i] / niceMax(max)) * 100)}%` }} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex gap-3 sm:gap-5">
        {labels.map((l) => (
          <span key={l} className="flex-1 truncate text-center text-[0.68rem] text-[#8a8a84]">{l}</span>
        ))}
      </div>
    </div>
  );
}

/* Single series bars with value labels on top. */
function Bars({ labels, values, format = (v: number) => String(v) }: {
  labels: string[]; values: number[]; format?: (v: number) => string;
}) {
  const max = Math.max(...values);
  return (
    <div>
      <div className="flex h-36 items-end gap-2.5 border-b border-[#e6e6e0]" aria-hidden>
        {values.map((v, i) => (
          <div key={i} className="flex flex-1 flex-col items-center justify-end gap-1.5 self-stretch">
            <span className="text-[0.66rem] font-medium text-[#55554f]">{format(v)}</span>
            <div className={`w-full max-w-12 rounded-t-[6px] ${i === values.length - 1 ? "bg-[linear-gradient(180deg,#2b2b2b,#141414)]" : "bg-[linear-gradient(180deg,#d8d8d0,#bfbfb5)]"}`} style={{ height: `${Math.max(4, (v / max) * 78)}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2.5">
        {labels.map((l) => (
          <span key={l} className="flex-1 truncate text-center text-[0.68rem] text-[#8a8a84]">{l}</span>
        ))}
      </div>
    </div>
  );
}

/* Line chart with dots and end value. */
function Line({ labels, values, format = (v: number) => String(v), compact = false }: {
  labels: string[]; values: number[]; format?: (v: number) => string; compact?: boolean;
}) {
  const gid = useId().replace(/:/g, "");
  const max = Math.max(...values) * 1.18;
  const min = Math.min(...values) * 0.62;
  const pts = values.map((v, i) => [
    10 + (i / (values.length - 1)) * 280,
    96 - ((v - min) / (max - min)) * 82,
  ] as const);
  const d = smoothPath(pts);
  return (
    <div>
      <svg viewBox="0 0 300 110" className={compact ? "mx-auto h-[4.6rem] w-full" : "w-full"} preserveAspectRatio="xMidYMid meet" role="img" aria-label={`Trend from ${format(values[0])} to ${format(values[values.length - 1])}`}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#141414" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#141414" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[26, 61, 96].map((y) => (
          <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#f0f0eb" />
        ))}
        <path d={`${d} L 290,104 L 10,104 Z`} fill={`url(#${gid})`} />
        <path d={d} fill="none" stroke="#141414" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === pts.length - 1 ? 4.4 : 3} fill="#fff" stroke="#141414" strokeWidth="2.2" />
        ))}
        <text x="290" y={Math.max(13, pts[pts.length - 1][1] - 11)} textAnchor="end" fontSize="12" fontWeight="650" fill="#141414">
          {format(values[values.length - 1])}
        </text>
      </svg>
      <div className="mt-1.5 flex justify-between border-t border-[#f0f0eb] pt-2">
        {labels.map((l) => (
          <span key={l} className="text-[0.7rem] text-[#8a8a84]">{l}</span>
        ))}
      </div>
    </div>
  );
}

/* Donut with full legend: category, value and share. */
function DonutLegend({ centre, centreNote, items }: {
  centre: string; centreNote: string; items: [string, number, string][];
}) {
  const total = items.reduce((s, [, v]) => s + v, 0);
  const r = 46;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
      <div className="relative shrink-0">
        <svg viewBox="0 0 124 124" className="h-36 w-36 -rotate-90 sm:h-40 sm:w-40" aria-hidden>
          {items.map(([, v], i) => {
            const dash = (v / total) * c;
            const el = (
              <circle key={i} cx="62" cy="62" r={r} fill="none" stroke={shades[i]} strokeWidth="15"
                strokeDasharray={`${Math.max(0, dash - 2.5)} ${c - dash + 2.5}`} strokeDashoffset={-offset} />
            );
            offset += dash;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="max-w-[5.2rem] text-[0.98rem] font-semibold leading-tight tracking-[-0.01em]">{centre}</p>
          <p className="max-w-[4.4rem] text-[0.56rem] uppercase leading-tight tracking-[0.08em] text-[#8a8a84]">{centreNote}</p>
        </div>
      </div>
      <ul className="min-w-[10rem] flex-1 space-y-2">
        {items.map(([name, v, shown], i) => (
          <li key={name} className="flex items-baseline gap-2 text-[0.8rem]">
            <span aria-hidden className="h-2.5 w-2.5 shrink-0 translate-y-px rounded-[3px]" style={{ background: shades[i] }} />
            <span className="min-w-0 flex-1 truncate">{name}</span>
            <span className="font-medium">{shown}</span>
            <span className="w-10 text-right text-[#8a8a84]">{Math.round((v / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Horizontal breakdown bars with values. */
function Hbars({ items, format = (v: number) => String(v) }: {
  items: [string, number][]; format?: (v: number) => string;
}) {
  const max = Math.max(...items.map(([, v]) => v));
  return (
    <ul className="space-y-3">
      {items.map(([name, v], i) => (
        <li key={name}>
          <div className="flex items-baseline justify-between gap-3 text-[0.8rem]">
            <span className="min-w-0 truncate">{name}</span>
            <span className="shrink-0 font-medium">{format(v)}</span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#f0f0eb] shadow-[inset_0_1px_2px_rgba(20,20,20,0.06)]" aria-hidden>
            <div className="h-full rounded-full" style={{ width: `${Math.max(3, (v / max) * 100)}%`, background: `linear-gradient(90deg, ${shades[Math.min(i + 1, 4)]}, ${shades[Math.min(i, 3)]})` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Progress({ label: l, value, note }: { label: string; value: number; note: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-[0.82rem]">
        <span className="min-w-0 truncate">{l}</span>
        <span className={`shrink-0 ${muted}`}>{note}</span>
      </div>
      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#f0f0eb] shadow-[inset_0_1px_2px_rgba(20,20,20,0.06)]" aria-hidden>
        <div className="h-full rounded-full bg-[linear-gradient(90deg,#55554f,#141414)]" style={{ width: `${Math.min(100, value)}%` }} />
      </div>
    </div>
  );
}

function Rows({ items }: { items: [string, string][] }) {
  return (
    <ul className="divide-y divide-[#f0f0eb]">
      {items.map(([a, b]) => (
        <li key={a} className="flex items-baseline justify-between gap-4 py-2 text-[0.82rem] first:pt-0 last:pb-0">
          <span className="min-w-0 truncate">{a}</span>
          <span className={`shrink-0 font-medium ${muted}`}>{b}</span>
        </li>
      ))}
    </ul>
  );
}

/* Detailed table with status pills. */
function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-[0.78rem]">
        <thead>
          <tr className="border-b border-[#e6e6e0] bg-[#fafaf8]">
            {head.map((h, i) => (
              <th key={h} className={`px-1 pb-2.5 pt-2 pr-3 font-mono text-[0.6rem] font-medium uppercase tracking-[0.12em] text-[#8a8a84] ${i === head.length - 1 ? "pr-0 text-right" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#f0f0eb]">
          {rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, i) => (
                <td key={i} className={`px-1 py-2.5 pr-3 align-middle ${i === 0 ? "font-medium" : "text-[#55554f]"} ${i === row.length - 1 ? "pr-0 text-right" : ""}`}>
                  {i === row.length - 1 ? (
                    <span className="inline-block rounded-full border border-[#e6e6e0] bg-[#fafaf8] px-2.5 py-1 text-center text-[0.7rem] font-medium leading-snug text-[#141414]">{cell}</span>
                  ) : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Checklist({ items }: { items: [string, boolean][] }) {
  return (
    <ul className="space-y-2.5">
      {items.map(([text, done]) => (
        <li key={text} className="flex items-center gap-2.5 text-[0.84rem]">
          <span aria-hidden className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[0.65rem] ${done ? "border-[#141414] bg-[#141414] text-white" : "border-[#cfcfc8] bg-white text-transparent"}`}>✓</span>
          <span className={done ? "text-[#8a8a84] line-through decoration-[#cfcfc8]" : ""}>{text}</span>
        </li>
      ))}
    </ul>
  );
}


/* Two-series area chart: primary filled area, secondary line, annotation. */
function AreaChart({ labels, a, b, aName, bName, note }: {
  labels: string[]; a: number[]; b: number[]; aName: string; bName: string; note?: string;
}) {
  const gid = useId().replace(/:/g, "");
  const max = niceMax(Math.max(...a, ...b) * 1.08);
  const X = (i: number) => 36 + (i / (a.length - 1)) * 250;
  const Y = (v: number) => 132 - (v / max) * 116;
  const ptsA = a.map((v, i) => [X(i), Y(v)] as const);
  const ptsB = b.map((v, i) => [X(i), Y(v)] as const);
  const dA = smoothPath(ptsA), dB = smoothPath(ptsB);
  const lastX = X(a.length - 1);
  const midY = (Y(a[a.length - 1]) + Y(b[b.length - 1])) / 2;
  return (
    <div>
      <Legend items={[aName, bName]} />
      <svg viewBox="0 0 300 154" className="w-full" role="img" aria-label={`${aName} compared with ${bName}`}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#141414" stopOpacity="0.20" />
            <stop offset="55%" stopColor="#141414" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#141414" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1="36" x2="292" y1={132 - f * 116} y2={132 - f * 116} stroke="#f0f0eb" />
            <text x="32" y={136 - f * 116} textAnchor="end" fontSize="9.5" fill="#b8b8b0">{Math.round(max * f)}</text>
          </g>
        ))}
        <line x1="36" x2="292" y1="132" y2="132" stroke="#e0e0d8" />
        <path d={`${dA} L ${lastX},132 L 36,132 Z`} fill={`url(#${gid})`} />
        <path d={dB} fill="none" stroke="#a8a8a0" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
        <path d={dA} fill="none" stroke="#141414" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
        {ptsA.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.4" fill="#fff" stroke="#141414" strokeWidth="2.2" />)}
        {ptsB.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#fff" stroke="#a8a8a0" strokeWidth="2" />)}
        <line x1={lastX} x2={lastX} y1={Y(a[a.length - 1])} y2={Y(b[b.length - 1])} stroke="#141414" strokeWidth="1" strokeDasharray="2 3" opacity="0.4" />
        {note && (
          <g>
            <rect x={lastX - 108} y={midY - 11} width="100" height="21" rx="10.5" fill="#141414" />
            <text x={lastX - 58} y={midY + 3.5} textAnchor="middle" fontSize="10" fontWeight="600" fill="#fff">{note}</text>
          </g>
        )}
        {labels.map((l, i) => (
          <text key={l} x={X(i)} y="149" textAnchor="middle" fontSize="10" fill="#8a8a84">{l}</text>
        ))}
      </svg>
    </div>
  );
}

/* Funnel: centred narrowing bars with conversion context. */
function Funnel({ items }: { items: [string, number, string][] }) {
  const max = Math.max(...items.map(([, v]) => v));
  return (
    <ul className="space-y-2">
      {items.map(([name, v, shown], i) => (
        <li key={name} className="flex items-center gap-3">
          <span className="w-24 shrink-0 truncate text-right text-[0.78rem] text-[#55554f] sm:w-28">{name}</span>
          <div className="flex flex-1 justify-center" aria-hidden>
            <div className="flex h-9 items-center justify-center rounded-[0.65rem] text-[0.78rem] font-semibold shadow-[0_8px_18px_-12px_rgba(20,20,20,0.55)]"
              style={{ width: `${Math.max(18, (v / max) * 100)}%`, background: `linear-gradient(90deg, ${shades[Math.min(i + 1, 5)]}, ${shades[Math.min(i, 4)]})`, color: i > 2 ? "#141414" : "#fff" }}>
              {shown}
            </div>
          </div>
          <span className="w-12 shrink-0 text-[0.74rem] text-[#8a8a84]">{Math.round((v / max) * 100)}%</span>
        </li>
      ))}
    </ul>
  );
}

/* Semicircle readiness gauge. */
function Gauge({ value, label: l, note }: { value: number; label: string; note: string }) {
  const gid = useId().replace(/:/g, "");
  const r = 52, arc = Math.PI * r;
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 140 88" className="w-48" role="img" aria-label={`${l}: ${value} percent`}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8a8a84" />
            <stop offset="100%" stopColor="#141414" />
          </linearGradient>
        </defs>
        <path d="M 18 78 A 52 52 0 0 1 122 78" fill="none" stroke="#ecece7" strokeWidth="13" strokeLinecap="round" />
        <path d="M 18 78 A 52 52 0 0 1 122 78" fill="none" stroke={`url(#${gid})`} strokeWidth="13" strokeLinecap="round"
          strokeDasharray={`${(value / 100) * arc} ${arc}`} />
        <text x="70" y="66" textAnchor="middle" fontSize="27" fontWeight="650" fill="#141414">{value}%</text>
        <text x="18" y="88" textAnchor="middle" fontSize="8.5" fill="#b8b8b0">0</text>
        <text x="122" y="88" textAnchor="middle" fontSize="8.5" fill="#b8b8b0">100</text>
      </svg>
      <p className="mt-1 text-[0.84rem] font-semibold">{l}</p>
      <p className={`mt-0.5 text-center text-[0.74rem] ${muted}`}>{note}</p>
    </div>
  );
}

/* Gantt style timeline rows. */
function Gantt({ items }: { items: [string, number, number, string][] }) {
  return (
    <div>
      <div className="mb-2 flex pl-28 text-[0.66rem] text-[#b8b8b0] sm:pl-36" aria-hidden>
        {["Week 1", "Week 2", "Week 3", "Week 4"].map((w) => <span key={w} className="flex-1">{w}</span>)}
      </div>
      <ul className="space-y-2.5">
        {items.map(([name, start, width, shown]) => (
          <li key={name} className="flex items-center gap-3">
            <span className="w-24 shrink-0 truncate text-right text-[0.78rem] text-[#55554f] sm:w-32">{name}</span>
            <div className="relative h-7 flex-1 rounded-lg bg-[#f4f4f0]" aria-hidden>
              {[25, 50, 75].map((x) => <span key={x} className="absolute inset-y-0 w-px bg-white" style={{ left: `${x}%` }} />)}
              <div className="absolute inset-y-1 flex items-center rounded-md bg-[linear-gradient(90deg,#3a3a36,#141414)] px-2 text-[0.66rem] font-medium text-white shadow-[0_8px_16px_-10px_rgba(20,20,20,0.6)]"
                style={{ left: `${start}%`, width: `${width}%` }}>
                <span className="truncate">{shown}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* 01 Personal Finance: money in, money out, budgets, goals, currencies. */
export function FinancePreview({ compact = false }: { compact?: boolean }) {
  return (
    <Shell eyebrow="Personal finance" title="Your money, at a glance"
      nav={["Dashboard", "Transactions", "Budgets", "Goals", "Reports"]}
      actions={["Add income", "Add expense", "Transfer"]} period="Dec 2026"
      modules="10 databases · Transactions, Accounts, Categories, Budgets, Goals, Debts, Recurring, Investments, Monthly Reports, Currency Rates">
      <Kpis items={[
        ["Income · Dec", "AED 19,407", "Salary, freelance and interest", [17.2,18.1,18.9,19.4]],
        ["Expenses · Dec", "AED 6,432", "Net of AED 120 refund", [7.4,7.1,6.8,6.4]],
        ["Saved · Dec", "AED 12,975", "Kept from every dirham earned", [9.8,11,12.1,12.975]],
        ["Savings rate", "66.9%", "Of income kept this month", 66.9],
      ]} />
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Where the money went" sub="Demo month · AED">
          <DonutLegend centre="AED 6,432" centreNote="Total spent" items={[
            ["Housing", 4200, "4,200"], ["Groceries", 980, "980"], ["Dining out", 560, "560"],
            ["Transport", 342, "342"], ["Everything else", 350, "350"],
          ]} />
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#f0f0eb] pt-3.5 text-center">
            {[["Top category", "Housing 65%"], ["Refund", "AED 120 back"], ["Net spent", "AED 6,432"]].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-[#fafaf8] px-2 py-2.5">
                <p className={label}>{k}</p>
                <p className="mt-1 text-[0.82rem] font-semibold">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-[#f0f0eb] pt-3.5">
            <p className="mb-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-[#8a8a84]">Income sources · Dec</p>
            <div className="space-y-2.5">
              <Progress label="Salary" value={93} note="AED 18,000" />
              <Progress label="Freelance and interest" value={7} note="AED 1,407" />
            </div>
          </div>
        </Panel>
        <Panel title="Cashflow" sub="Demo months · AED thousands">
          <AreaChart labels={["Sep", "Oct", "Nov", "Dec"]} a={[17.2, 18.1, 18.9, 19.4]} b={[7.4, 7.1, 6.8, 6.4]}
            aName="Income" bName="Expenses" note="Saved 12,975" />
          <p className={`mt-3 text-[0.78rem] leading-relaxed ${muted}`}>
            The gap between the lines is your savings. It widened every demo month.
          </p>
        </Panel>
      </div>
      {!compact && (
        <>
          <div className="grid gap-3.5 lg:grid-cols-2">
            <Panel title="Budget vs actual" sub="Spent of monthly limit">
              <div className="space-y-3.5">
                <Progress label="Housing" value={93} note="4,200 of 4,500" />
                <Progress label="Groceries" value={82} note="980 of 1,200" />
                <Progress label="Dining out" value={70} note="560 of 800" />
                <Progress label="Transport" value={68} note="342 of 500" />
              </div>
            </Panel>
            <Panel title="Savings trend" sub="Saved per demo month · AED">
              <Line labels={["Sep", "Oct", "Nov", "Dec"]} values={[9800, 11000, 12100, 12975]}
                format={(v) => `AED ${v.toLocaleString()}`} />
            </Panel>
          </div>
          <div className="grid gap-3.5 lg:grid-cols-2">
            <Panel title="Goals and recurring" sub="Progress you can see">
              <div className="space-y-3.5">
                <Progress label="Emergency fund" value={67} note="AED 20,000 of 30,000" />
                <Progress label="Debt remaining" value={26} note="AED 1,300 left" />
              </div>
              <div className="mt-4 border-t border-[#f0f0eb] pt-3">
                <Rows items={[["Recurring payments", "Scheduled"], ["Next monthly review", "1 Jan"], ["Accounts tracked", "Everyday · Savings · USD"]]} />
              </div>
            </Panel>
            <Panel title="Multi-currency, converted for you" sub="Stored rate per entry">
              <Table head={["Entry", "Original", "In AED"]} rows={[
                ["Online course", "USD 100", "AED 367.25"],
                ["Freelance payment", "INR 20,000", "AED 820"],
                ["Salary", "AED 18,000", "AED 18,000"],
                ["Transfer to savings", "AED 2,000", "Not an expense"],
              ]} />
            </Panel>
          </div>
          <Insight points={[
            "Housing is 65% of spending, so groceries at 82% of budget is the line to watch.",
            "Savings widened every demo month, from AED 9,800 to AED 12,975.",
            "Transfers, debt principal and investments never inflate expenses.",
            "USD and INR entries keep their stored rate, so history never changes silently.",
          ]} />
        </>
      )}
    </Shell>
  );
}

/* 02 Lead CRM: pipeline value, stages, sources, follow-up queue. */
export function LeadCrmPreview({ compact = false }: { compact?: boolean }) {
  return (
    <Shell eyebrow="Lead CRM" title="Pipeline and follow-ups"
      nav={["Pipeline", "Follow-ups", "Reports", "Scripts"]}
      actions={["Add lead", "Log follow-up", "Add deal"]} period="Jan 2027"
      modules="8 databases · Leads, Companies, Activities, Deals, Sources, Tasks, Scripts, Settings · 40 views · 13 charts">
      <Kpis items={[
        ["Open pipeline", "AED 267,000", "16 demo leads tracked", [148,196,267,231]],
        ["Weighted pipeline", "AED 128,050", "48% of open value, stage adjusted", 48],
        ["Won", "AED 77,000", "2 won of 3 closed", 67],
        ["Hot leads open", "5", "4 overdue · 3 due today", 31],
      ]} />
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Pipeline funnel" sub="Demo pipeline · 16 leads">
          <Funnel items={[
            ["New", 16, "16 leads"], ["Contacted", 13, "13"], ["Qualified", 10, "10"],
            ["Call booked", 7, "7"], ["Proposal sent", 5, "5"], ["Won", 2, "2 won"],
          ]} />
          <p className={`mt-3 text-[0.78rem] leading-relaxed ${muted}`}>
            Stage counts from the demo pipeline, plus 1 lost lead tracked separately.
          </p>
        </Panel>
        <Panel title="Where leads come from" sub="By source · Demo data">
          <DonutLegend centre="16 leads" centreNote="All sources" items={[
            ["Referral", 4, "4"], ["Website", 3, "3"], ["Google", 3, "3"],
            ["Instagram", 2, "2"], ["WhatsApp", 2, "2"], ["Event and partner", 2, "2"],
          ]} />
        </Panel>
      </div>
      {!compact && (
        <>
          <div className="grid gap-3.5 lg:grid-cols-2">
            <Panel title="Monthly pipeline value" sub="Demo months · AED thousands">
              <Bars labels={["Oct", "Nov", "Dec", "Jan"]} values={[148, 196, 267, 231]}
                format={(v) => `${v}k`} />
            </Panel>
            <Panel title="New leads per month" sub="Demo months">
              <Line labels={["Oct", "Nov", "Dec", "Jan"]} values={[4, 6, 9, 7]}
                format={(v) => `${v} leads`} />
            </Panel>
          </div>
          <Panel title="Follow-up queue" sub="Work this list first">
            <Table head={["Queue", "Count", "Next action", "Status"]} rows={[
              ["Overdue follow-ups", "4 leads", "Call today", "Overdue"],
              ["Due today", "3 leads", "Send message", "Due today"],
              ["Calls booked", "2 calls", "Prepare notes", "Booked"],
              ["Average response time", "3.69 hours", "Keep under 4 hours", "On track"],
            ]} />
          </Panel>
          <Insight points={[
            "Referrals bring the most leads: 4 of 16 in the demo pipeline.",
            "AED 128,050 weighted value sits behind 7 follow-ups due now.",
            "Response time averages 3.69 hours, inside the 4 hour target.",
            "Clearing 4 overdue follow-ups protects value already earned.",
          ]} />
        </>
      )}
    </Shell>
  );
}

/* 03 Agency Operations: delivery, capacity, billing, ageing. */
export function AgencyPreview() {
  return (
    <Shell eyebrow="Agency operations" title="Clients, delivery, cash"
      nav={["Clients", "Projects", "Tasks", "Invoices", "SOPs"]}
      actions={["Add client", "Add project", "Add task"]} period="Jan 2027"
      modules="9 databases · Clients, Projects, Tasks, Team Capacity, Invoices, Services, Meetings, SOPs, Reports · 39 views · 18 charts">
      <Kpis items={[
        ["Active clients", "5", "8 clients tracked in total", 63],
        ["Active projects", "6", "4 in progress · 2 in review", 60],
        ["Monthly retainers", "AED 65,000", "Recurring revenue base", [52,58,65,65]],
        ["Outstanding", "AED 88,500", "48% of AED 184,500 billed", 48],
      ]} />
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Billed vs collected" sub="AED thousands · Demo data">
          <AreaChart labels={["Nov", "Dec", "Jan"]} a={[45, 86.5, 53]} b={[45, 37, 14]}
            aName="Billed" bName="Collected" note="Gap 88.5k" />
          <p className={`mt-3 text-[0.78rem] leading-relaxed ${muted}`}>
            December billing jumped, collections lagged. That gap is the cash to chase.
          </p>
        </Panel>
        <Panel title="Projects by status" sub="10 demo projects">
          <DonutLegend centre="6 active" centreNote="Of 10 projects" items={[
            ["In progress", 4, "4"], ["In review", 2, "2"], ["Planning", 2, "2"],
            ["On hold", 1, "1"], ["Completed", 1, "1"],
          ]} />
          <div className="mt-4 border-t border-[#f0f0eb] pt-1">
            <Rows items={[
              ["Active delivery", "6 projects"],
              ["Waiting on clients", "2 projects"],
              ["SOP library", "8 guides"],
            ]} />
          </div>
        </Panel>
      </div>
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Team capacity" sub="Allocated hours · Demo sample">
          <Hbars items={[
            ["Maya · Content lead", 43], ["Priya · Developer", 27], ["Leo · Media buyer", 14],
            ["Omar · Designer", 11], ["Tom · Operations", 6], ["Sara · Account lead", 4],
          ]} format={(v) => `${v}%`} />
        </Panel>
        <Panel title="Invoice ageing" sub="Outstanding by age · AED">
          <Hbars items={[["Current", 56500], ["1 to 30 days", 32000]]}
            format={(v) => `AED ${v.toLocaleString()}`} />
          <div className="mt-4 border-t border-[#f0f0eb] pt-3">
            <Rows items={[["Collected so far", "AED 96,000"], ["Invoices tracked", "14"], ["Overdue invoices", "2"]]} />
          </div>
        </Panel>
      </div>
      <Panel title="Delivery risks" sub="Needs attention today">
        <Table head={["Signal", "Count", "Detail", "Status"]} rows={[
          ["Overdue tasks", "4", "Of 11 open tasks", "Overdue"],
          ["Due today", "2", "Across active projects", "Due today"],
          ["Projects in review", "2", "Waiting on client feedback", "Waiting"],
          ["SOP library", "8 guides", "Repeat work documented", "Ready"],
        ]} />
      </Panel>
      <Insight points={[
        "AED 32,000 is ageing past current terms.",
        "Retainers bring AED 65,000 a month as a recurring base.",
        "December billing jumped to AED 86,500 while collections lagged.",
        "One collections push closes most of the billed to collected gap.",
      ]} />
    </Shell>
  );
}

/* 04 Client Onboarding: stages, per-client progress, missing items. */
export function OnboardingPreview() {
  return (
    <Shell eyebrow="Client onboarding" title="New clients, step by step"
      nav={["Clients", "Checklists", "Kickoffs", "Welcome pack"]}
      actions={["Add client", "Request assets", "Book kickoff"]} period="Jan 2027"
      modules="9 databases · Clients, Checklists, Intake and Assets, Meetings, Access Requests, Milestones, Communication, Templates, Settings · 36 views · 17 charts">
      <Kpis items={[
        ["Clients tracked", "8", "6 onboarding right now", 75],
        ["Checklist done", "34 of 64", "Across all clients", 53],
        ["Missing from clients", "14 items", "6 intake · 4 access", 22],
        ["Overdue items", "8", "1 due today", 13],
      ]} />
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Onboarding journey" sub="8 demo clients · 6 active">
          <Funnel items={[
            ["Intake", 8, "8 clients"], ["Signed", 6, "6"], ["Assets pending", 5, "5"],
            ["Kickoff setup", 4, "4"], ["Ready to launch", 3, "3"],
          ]} />
          <p className={`mt-3 text-[0.78rem] leading-relaxed ${muted}`}>
            Where each client sits today, from intake to launch ready.
          </p>
        </Panel>
        <Panel title="New onboardings per month" sub="Demo data">
          <Bars labels={["Nov", "Dec", "Jan"]} values={[3, 4, 1]} format={(v) => `${v} clients`} />
          <p className={`mt-3 text-[0.78rem] leading-relaxed ${muted}`}>
            December brought the most new clients. Capacity planning starts here.
          </p>
        </Panel>
      </div>
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Checklist progress by client" sub="8 steps each · Demo data">
          <div className="space-y-3.5">
            <Progress label="Finished Restaurant" value={100} note="8 of 8" />
            <Progress label="Care Clinic Group" value={88} note="7 of 8" />
            <Progress label="North Retail Group" value={88} note="7 of 8" />
            <Progress label="Palm Hospitality" value={50} note="4 of 8" />
            <Progress label="City Property Partners" value={12} note="1 of 8" />
          </div>
        </Panel>
        <Panel title="What is still missing" sub="Client-owned items">
          <Hbars items={[
            ["Intake answers missing", 6], ["Access requests missing", 4],
            ["Waiting on client", 6], ["Assets in review", 1],
          ]} format={(v) => `${v} items`} />
          <p className={`mt-3 text-[0.78rem] leading-relaxed ${muted}`}>
            Access is tracked by request status. Passwords are never stored.
          </p>
        </Panel>
      </div>
      <Panel title="Milestones and kickoffs" sub="Next steps">
        <Table head={["Item", "Detail", "Owner", "Status"]} rows={[
          ["Kickoff meetings", "7 tracked · 5 scheduled", "Account lead", "Scheduled"],
          ["Overdue milestones", "1 milestone", "Delivery team", "Overdue"],
          ["Welcome pack templates", "7 ready to send", "Operations", "Ready"],
          ["Ready to launch", "1 client", "Delivery team", "Ready"],
        ]} />
      </Panel>
      <Insight points={[
        "Two clients are at 88% checklist progress, nearly launch ready.",
        "One client is stuck at 12% with missing items to chase.",
        "14 client-owned items are missing: 6 intake, 4 access.",
        "Access is tracked by request status, never by password.",
      ]} />
    </Shell>
  );
}

/* 05 Website Project Planner: phases, pages, content, invoices. */
export function WebsitePlannerPreview() {
  return (
    <Shell eyebrow="Website project planner" title="Build, content, launch"
      nav={["Timeline", "Pages", "Content", "Approvals", "Launch"]}
      actions={["Add project", "Add page", "Request content"]} period="Launch plan"
      modules="10 databases · Projects, Sitemap Pages, Tasks, Content, Approvals, Development and Launch Checklists, Milestones, Budget, Settings · 55 views">
      <Kpis items={[
        ["Active projects", "2", "3 projects tracked", 67],
        ["Overdue tasks", "3", "Of 14 tasks", 21],
        ["Missing content", "4 items", "Of 8 content assets", 50],
        ["Outstanding", "AED 12,000", "Invoiced AED 36,000", 33],
      ]} />
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Build timeline" sub="Phases and completion · Demo data">
          <Gantt items={[
            ["Discovery", 0, 25, "Done"], ["Design", 18, 34, "In review"],
            ["Content", 38, 38, "4 missing"], ["Build", 55, 35, "40% Aurora"],
            ["Launch checks", 82, 18, "2 of 12"],
          ]} />
          <div className="mt-4 space-y-3">
            <Progress label="Aurora Interiors" value={40} note="21 days to launch" />
            <Progress label="Palm Retail" value={19} note="35 days to launch" />
          </div>
          <div className="mt-4 border-t border-[#f0f0eb] pt-3">
            <Rows items={[["Approvals waiting", "2 · oldest 4 days"], ["Launch blockers", "1"], ["Milestones done", "3 of 7"]]} />
          </div>
        </Panel>
        <Panel title="Pages by status" sub="12 demo pages">
          <DonutLegend centre="4 of 12" centreNote="Pages complete" items={[
            ["Approved", 2, "2"], ["Live", 2, "2"], ["Content needed", 2, "2"],
            ["Planned", 2, "2"], ["In build or review", 2, "2"], ["Design or wireframe", 2, "2"],
          ]} />
        </Panel>
      </div>
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Tasks and invoicing by month" sub="Demo data">
          <GroupedBars labels={["Dec", "Jan"]} a={[8, 6]} b={[18, 18]}
            aName="Tasks due" bName="Invoiced · AED thousands" />
        </Panel>
        <Panel title="Readiness checks" sub="Done of total">
          <div className="space-y-3.5">
            <Progress label="Tasks complete" value={43} note="6 of 14" />
            <Progress label="Development checks" value={25} note="2 of 8" />
            <Progress label="Launch checklist" value={17} note="2 of 12" />
            <Progress label="Content received" value={50} note="4 of 8" />
          </div>
        </Panel>
      </div>
      <Panel title="Money and attention" sub="Demo projects">
        <Table head={["Item", "Amount or count", "Detail", "Status"]} rows={[
          ["Project budgets", "AED 51,000", "Across 3 projects", "Tracked"],
          ["Paid so far", "AED 24,000", "Of AED 36,000 invoiced", "Part paid"],
          ["Budget remaining", "AED 15,000", "Aurora 3,000 · Palm 12,000", "Available"],
          ["Needs attention", "2 projects", "Launch blocker · Overdue tasks", "Action"],
        ]} />
      </Panel>
      <Insight points={[
        "Aurora is 40% complete with 21 days to launch.",
        "Content is the constraint: 4 of 8 assets still missing.",
        "2 approvals are waiting, the oldest for 4 days.",
        "AED 12,000 remains outstanding of AED 36,000 invoiced.",
      ]} />
    </Shell>
  );
}

/* 06 Content Calendar: week, channels, prompts, performance. */
export function ContentPreview() {
  const days: [string, string][] = [
    ["Mon", "Reel"], ["Tue", "Draft"], ["Wed", "Post"], ["Thu", "Story"],
    ["Fri", "Reel"], ["Sat", "Idea"], ["Sun", "Post"],
  ];
  return (
    <Shell eyebrow="Content calendar" title="Plan, publish, learn"
      nav={["Calendar", "Ideas", "AI prompts", "Approvals", "Results"]}
      actions={["Add content", "Add idea", "Use a prompt"]} period="Jan 2027"
      modules="9 databases · Content, Channels, Campaigns, Ideas, AI Prompts, Approvals, Assets, Performance, Settings · 45 views">
      <Kpis items={[
        ["Reach recorded", "20,000", "3 measured demo posts", [4000,6000,10000]],
        ["Engagements", "1,966", "Across measured posts", 9.8],
        ["Engagement rate", "9.7%", "Average of 3 posts", [7.9,9.7,11.4]],
        ["Waiting approval", "1", "2 drafts overdue", 10],
      ]} />
      <Panel title="Publishing week" sub="10 content items in the demo pipeline">
        <div className="grid grid-cols-7 gap-1.5">
          {days.map(([day, item], i) => (
            <div key={day} className="min-h-16 rounded-lg bg-[#f4f4f0] p-1.5 sm:min-h-[4.5rem] sm:p-2">
              <p className="text-[0.66rem] font-semibold text-[#8a8a84]">{day}</p>
              <p className={`mt-1.5 truncate rounded-md px-1.5 py-1 text-[0.66rem] ${i % 2 === 0 ? "bg-[#141414] text-white" : "border border-[#e0e0da] bg-white text-[#55554f]"}`}>{item}</p>
            </div>
          ))}
        </div>
        <div className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1 text-[0.76rem] text-[#55554f]">
          <span>Published last 7 days: <strong className="text-[#141414]">3</strong></span>
          <span>Ideas ready: <strong className="text-[#141414]">2</strong></span>
          <span>Assets missing: <strong className="text-[#141414]">3 of 5</strong></span>
        </div>
      </Panel>
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Content by status" sub="10 demo items">
          <DonutLegend centre="5 of 10" centreNote="Ready or live" items={[
            ["Published", 3, "3"], ["Drafting", 2, "2"], ["In review", 1, "1"],
            ["Scheduled", 1, "1"], ["Approved", 1, "1"], ["Idea or parked", 2, "2"],
          ]} />
        </Panel>
        <Panel title="Engagement rate by channel" sub="Measured demo posts">
          <Hbars items={[["Instagram", 10.6], ["LinkedIn", 7.9]]} format={(v) => `${v}%`} />
          <div className="mt-4 border-t border-[#f0f0eb] pt-3">
            <Rows items={[
              ["Homepage mistakes reel", "9.7% · 10,000 reach"],
              ["Booking page carousel", "11.4% · 6,000 reach"],
              ["Launch week post", "7.9% · 4,000 reach"],
            ]} />
          </div>
        </Panel>
      </div>
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="AI prompt library" sub="12 prompts · Copy and paste">
          <Table head={["Prompt", "Structure", "Status"]} rows={[
            ["Hook ideas", "Role · Input · Output", "Ready"],
            ["Caption writer", "With quality checks", "Ready"],
            ["Repurpose a post", "One post, four formats", "Ready"],
            ["Email subject lines", "With examples", "Ready"],
          ]} />
        </Panel>
        <Panel title="Engagement trend" sub="Measured demo posts">
          <Line labels={["Launch post", "Carousel", "Reel"]} values={[7.9, 11.4, 9.7]}
            format={(v) => `${v}%`} />
          <p className={`mt-3 text-[0.78rem] leading-relaxed ${muted}`}>
            Publishing plan: 7 items in January, 2 in December, 1 still needs a date.
          </p>
        </Panel>
      </div>
      <Insight points={[
        "The carousel earned the highest rate: 11.4% on 6,000 reach.",
        "2 drafts are overdue and 1 post waits for approval.",
        "January is planned with 7 items, 1 item needs a date.",
        "12 AI prompts include inputs, output and quality checks.",
      ]} />
    </Shell>
  );
}

/* 07 E-commerce Launch Planner: readiness, budget, products, tests. */
export function EcommercePreview() {
  return (
    <Shell eyebrow="E-commerce launch" title="Ready to open the store"
      nav={["Launch plan", "Products", "Budget", "Suppliers", "Test orders"]}
      actions={["Add product", "Add task", "Log spend"]} period="Launch 15 Feb"
      modules="11 databases · Launch Projects, Periods, Suppliers, Inventory, Products, Store Setup, Campaigns, Order Tests, Finances, Tasks, Checklist · 46 views · 16 charts">
      <Kpis items={[
        ["Launch readiness", "39%", "23 of 59 checks done", 39],
        ["Budget remaining", "AED 10,750", "Of AED 25,000 budget", 57],
        ["Stock value", "AED 129,860", "10 demo products", 40],
        ["Days to launch", "44", "Demo launch 15 Feb", 39],
      ]} />
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Budget vs actual by month" sub="AED thousands · Demo data">
          <AreaChart labels={["Dec", "Jan", "Feb"]} a={[4.7, 12.9, 7.4]} b={[4.4, 7.85, 2]}
            aName="Budgeted" bName="Actual spend" note="Left 10,750" />
          <p className={`mt-3 text-[0.78rem] leading-relaxed ${muted}`}>
            January is the heavy spend month, still inside its budget line.
          </p>
        </Panel>
        <Panel title="Products by collection" sub="10 demo products">
          <DonutLegend centre="4 ready" centreNote="Of 10 products" items={[
            ["Kitchen", 3, "3"], ["Living", 3, "3"], ["Bath", 2, "2"],
            ["Home", 1, "1"], ["Seasonal", 1, "1"],
          ]} />
        </Panel>
      </div>
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Readiness by workstream" sub="Completion · Demo data">
          <div className="space-y-3.5">
            <Progress label="Order tests passed" value={63} note="5 of 8" />
            <Progress label="Store setup" value={55} note="6 of 11" />
            <Progress label="Product pages complete" value={40} note="4 of 10" />
            <Progress label="Launch tasks" value={31} note="5 of 16" />
            <Progress label="Launch checklist" value={21} note="3 of 14" />
          </div>
        </Panel>
        <Panel title="Launch readiness gauge" sub="23 of 59 checks done">
          <Gauge value={39} label="Ready to launch" note="44 days to demo launch · 4 of 10 products ready" />
          <div className="mt-3">
            <Hbars items={[["Ready", 4], ["In progress", 3], ["Draft", 2], ["Blocked", 1]]}
              format={(v) => `${v} products`} />
          </div>
          <div className="mt-4 border-t border-[#f0f0eb] pt-3">
            <Rows items={[["Suppliers tracked", "4"], ["Campaigns planned", "6"], ["Overdue blockers", "3"]]} />
          </div>
        </Panel>
      </div>
      <Panel title="Launch money" sub="Demo budget lines">
        <Table head={["Line", "Budgeted", "Actual", "Status"]} rows={[
          ["Total launch budget", "AED 25,000", "AED 14,250", "57% used"],
          ["Remaining", "AED 10,750", "For Feb launch work", "Available"],
          ["Campaign spend", "Example inputs", "AED 2,000 · 285 leads", "Example"],
          ["Test orders", "8 tests", "5 pass · 1 fail · 2 waiting", "Testing"],
        ]} />
      </Panel>
      <Insight points={[
        "Order tests pass at 63%, store setup is 55% done.",
        "The launch checklist is only 21% done, so risk sits in operations.",
        "AED 10,750 of the AED 25,000 budget remains.",
        "Readiness is visible 44 days before demo launch.",
      ]} />
    </Shell>
  );
}

/* 08 AI Automation Workflow Library: flow, tests, value, readiness. */
export function AiWorkflowPreview() {
  return (
    <Shell eyebrow="AI workflow library" title="Automations you can trust"
      nav={["Workflows", "Tests", "Prompts", "SOPs", "Value"]}
      actions={["Add workflow", "Add test", "Log time saved"]} period="Example inputs"
      modules="10 databases · Workflows, Use Cases, Tools, Prompts, SOP Steps, Test Cases, Time Saved, Implementation, Owners, Settings · 38 views · 15 charts">
      <Kpis items={[
        ["Workflows", "8", "2 ready to implement", 25],
        ["Average readiness", "41.75%", "Across 8 workflows", 41.75],
        ["Hours saved", "136.83", "Example monthly inputs", [20.66,55.34,60.83]],
        ["Net value", "AED 8,160", "After AED 1,230 tool costs", [1310,3230,3620]],
      ]} />
      <Panel title="How every workflow runs" sub="A person stays in control">
        <div className="flex flex-wrap items-stretch gap-2">
          {["Trigger", "AI step", "Update CRM", "Human hand-off"].map((step, i, arr) => (
            <div key={step} className="flex items-center gap-2">
              <span className={`rounded-lg px-3.5 py-2.5 text-[0.84rem] font-medium ${i === arr.length - 1 ? "bg-[#141414] text-white" : "border border-[#e0e0da] bg-[#fafaf8]"}`}>{step}</span>
              {i < arr.length - 1 && <span aria-hidden className="text-[#b8b8b0]">→</span>}
            </div>
          ))}
        </div>
        <p className={`mt-3.5 text-[0.8rem] leading-relaxed ${muted}`}>
          No fake live integrations. Each workflow documents its tools, prompts, SOP steps,
          test cases and the exact point where a person approves before anything reaches a customer.
        </p>
      </Panel>
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Hours saved by month" sub="Example inputs · Hours">
          <Bars labels={["Dec", "Jan", "Feb"]} values={[20.66, 55.34, 60.83]}
            format={(v) => `${v}h`} />
        </Panel>
        <Panel title="Net value by month" sub="Example inputs · AED">
          <Line labels={["Dec", "Jan", "Feb"]} values={[1310, 3230, 3620]}
            format={(v) => `AED ${v.toLocaleString()}`} />
        </Panel>
      </div>
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Readiness by workflow" sub="Demo data">
          <div className="space-y-3.5">
            <Progress label="Admin Summary" value={100} note="Ready" />
            <Progress label="Missed Lead Recovery" value={88} note="Nearly ready" />
            <Progress label="Enquiry Assistant" value={60} note="In testing" />
            <Progress label="Lead Qualification" value={43} note="Building" />
            <Progress label="Booking Hand-Off" value={29} note="Building" />
          </div>
        </Panel>
        <Panel title="Tests and status" sub="16 test cases">
          <DonutLegend centre="10 pass" centreNote="Of 16 tests" items={[
            ["Pass", 10, "10"], ["Not tested", 4, "4"], ["Fail", 2, "2"],
          ]} />
          <div className="mt-4 border-t border-[#f0f0eb] pt-3">
            <Rows items={[["Ready to implement", "2 workflows"], ["In testing or building", "5 workflows"], ["Blockers", "4"]]} />
          </div>
        </Panel>
      </div>
      <Insight points={[
        "2 of 8 workflows are ready, average readiness is 41.75%.",
        "Tests prove it first: 10 pass, 2 fail, 4 not tested.",
        "Example inputs show 136.83 hours and AED 8,160 net value.",
        "Every workflow ends with a human hand-off, not blind automation.",
      ]} />
    </Shell>
  );
}

/* 09 Starter Kit: tasks, money, leads, goals, upgrade path. */
export function StarterPreview() {
  return (
    <Shell eyebrow="Starter kit · Free" title="Start simple, stay organised"
      nav={["Today", "Tasks", "Money", "Leads", "Goals"]}
      actions={["Add task", "Add lead", "Record money"]} period="This week"
      modules="8 databases · Tasks, Mini Leads, Money Snapshot, Monthly Periods, Content, Goals, Resources, Settings · 41 views · 16 charts">
      <Kpis items={[
        ["Open tasks", "7", "2 due today · 1 overdue", 29],
        ["Net money", "AED 14,080", "Income minus expenses", [5220,5880,2980]],
        ["Open pipeline", "AED 26,800", "Won AED 13,500", 33],
        ["Active goals", "4", "1 goal completed", 20],
      ]} />
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Money in vs money out" sub="AED thousands · Demo data">
          <GroupedBars labels={["Nov", "Dec", "Jan"]} a={[8.5, 10.2, 3.5]} b={[3.28, 4.32, 0.52]}
            aName="Income" bName="Expenses" />
          <p className={`mt-3 text-[0.78rem] leading-relaxed ${muted}`}>
            Net kept: Nov AED 5,220 · Dec AED 5,880 · Jan AED 2,980 so far.
          </p>
        </Panel>
        <Panel title="Expenses by category" sub="Demo data · AED">
          <DonutLegend centre="AED 8,120" centreNote="Total spent" items={[
            ["Rent", 4400, "4,400"], ["Food", 1950, "1,950"], ["Marketing", 950, "950"],
            ["Transport", 420, "420"], ["Software", 400, "400"],
          ]} />
        </Panel>
      </div>
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Today focus" sub="Simple daily list">
          <Checklist items={[
            ["Follow up two leads", false], ["Record today expenses", false],
            ["Plan one post", true], ["Review the week", false],
          ]} />
          <div className="mt-4 border-t border-[#f0f0eb] pt-3">
            <Rows items={[["Content published", "3"], ["Content drafting", "3"], ["Notes pinned", "2"]]} />
          </div>
        </Panel>
        <Panel title="Mini lead funnel" sub="10 demo leads">
          <Funnel items={[
            ["New", 10, "10 leads"], ["Contacted", 7, "7"], ["Qualified", 5, "5"], ["Won", 2, "2 won"],
          ]} />
          <p className={`mt-3 text-[0.78rem] leading-relaxed ${muted}`}>
            Top source: referrals with 3 of 10 leads. Overdue follow-ups: 2.
          </p>
        </Panel>
      </div>
      <Panel title="Goal progress" sub="Demo goals">
        <div className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
          <Progress label="Portfolio" value={100} note="Done" />
          <Progress label="Qualified leads" value={42} note="42%" />
          <Progress label="Savings buffer" value={42} note="42%" />
          <Progress label="Content published" value={33} note="33%" />
        </div>
      </Panel>
      <Insight points={[
        "Tasks, money, leads, content and goals in one free hub.",
        "Net money is AED 14,080 across the demo months.",
        "Referrals are the top lead source: 3 of 10 leads.",
        "Upgrade path points to full Finance, CRM and Content systems.",
      ]} />
    </Shell>
  );
}

/* 10 Bundle: catalogue with purpose, setup progress, categories. */
export function BundlePreview() {
  const systems: [string, string, string][] = [
    ["01 Personal Finance", "Money, budgets, goals", "40% setup"],
    ["02 Lead CRM", "Pipeline and follow-ups", "70% setup"],
    ["03 Agency Operations", "Clients, delivery, invoices", "Not started"],
    ["04 Client Onboarding", "Intake to kickoff", "Not started"],
    ["05 Website Planner", "Build, content, launch", "Not started"],
    ["06 Content Calendar", "Publishing and AI prompts", "Not started"],
    ["07 E-commerce Launch", "Store launch readiness", "Not started"],
    ["08 AI Workflows", "Tested automations", "Not started"],
    ["09 Starter Kit", "Free daily hub", "Live"],
  ];
  return (
    <Shell eyebrow="The Greyline Bundle" title="Nine systems, one workspace"
      nav={["Catalogue", "Setup order", "Progress", "Versions"]}
      actions={["Start setup", "Open a system"]} period="Setup plan"
      modules="9 systems · 5 bundle databases · Setup Checklist, System Index, Version Log, Resources, Settings · 34 views · 11 charts">
      <Kpis items={[
        ["Systems included", "9", "Business, personal, growth", 100],
        ["Setup tasks done", "4 of 20", "16 open in demo plan", 20],
        ["Week 1 setup", "100%", "Foundations complete", 100],
        ["Average setup", "23.3%", "Across 9 demo systems", 23.3],
      ]} />
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Systems by category" sub="9 systems">
          <DonutLegend centre="9 systems" centreNote="One workspace" items={[
            ["Business", 4, "4"], ["Personal", 1, "1"], ["Marketing", 1, "1"],
            ["Commerce", 1, "1"], ["Automation", 1, "1"], ["Starter", 1, "1"],
          ]} />
          <div className="mt-4 border-t border-[#f0f0eb] pt-1">
            <Rows items={[
              ["Setup order", "20 guided tasks"],
              ["Duplicate links", "At checkout only"],
            ]} />
          </div>
        </Panel>
        <Panel title="Setup progress by system" sub="Demo setup plan">
          <div className="space-y-3.5">
            <Progress label="09 Starter Kit" value={100} note="Live" />
            <Progress label="02 Lead CRM" value={70} note="Demo mode" />
            <Progress label="01 Personal Finance" value={40} note="In setup" />
            <Progress label="03 to 08 systems" value={0} note="Set up in order" />
          </div>
        </Panel>
      </div>
      <Panel title="The full catalogue" sub="What each system runs">
        <Table head={["System", "Job it does", "Demo status"]} rows={systems} />
      </Panel>
      <div className="grid gap-3.5 lg:grid-cols-2">
        <Panel title="Setup plan by week" sub="20 demo tasks">
          <Bars labels={["Week 1", "Week 2", "Week 3", "Week 4"]} values={[4, 5, 5, 6]}
            format={(v) => `${v} tasks`} />
        </Panel>
        <Panel title="Version and support" sub="Kept current">
          <Rows items={[
            ["Version log entries", "10"], ["Action required", "None"],
            ["Optional updates", "9 systems"], ["Licence and refund", "Confirmed at launch"],
          ]} />
        </Panel>
      </div>
      <Insight points={[
        "Nine systems in one workspace, set up in a guided order.",
        "Week 1 foundations are 100% complete in the demo plan.",
        "Starter Kit is live, Lead CRM is in demo mode, Finance is in setup.",
        "Version log tracks updates across every system.",
      ]} />
    </Shell>
  );
}

/*
 * Shop covers: richer mini data preview, still clear at card size.
 * Title, two KPI chips and one main chart per template.
 */
function CoverShell({ title, kpis, spark, sparkLabel, children }: { title: string; kpis: [string, string][]; spark?: number[]; sparkLabel?: string; children: ReactNode }) {
  return (
    <div className={`flex flex-col bg-[linear-gradient(180deg,#fdfdfc_0%,#f6f6f2_100%)] p-4 [font-variant-numeric:tabular-nums] ${ink} sm:p-5`}>
      <div className="flex items-start justify-between gap-3">
        <p className={label}>Notion template</p>
        <span className="rounded-full border border-[#d8d8d2] bg-white px-2 py-0.5 font-mono text-[0.54rem] uppercase tracking-[0.12em] text-[#6f6f6a]">Preview · Demo</span>
      </div>
      <p className="font-display mt-1.5 flex min-h-[2.7rem] max-w-[22ch] items-start text-[1.22rem] leading-[1.1] tracking-[-0.01em]">{title}</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {kpis.map(([k, v]) => (
          <div key={k} className="min-w-0 rounded-[0.8rem] border border-[#e7e7e0] bg-white px-3 py-2.5 shadow-[0_10px_24px_-20px_rgba(20,20,20,0.4)]">
            <p className={label}>{k}</p>
            <p className="mt-1 truncate text-[1rem] font-semibold leading-none tracking-[-0.01em]">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex h-[10.4rem] flex-col justify-center overflow-hidden rounded-[0.9rem] border border-[#e7e7e0] bg-white p-3 pt-2.5 shadow-[0_16px_34px_-26px_rgba(20,20,20,0.45)]">{children}</div>
      {spark && (
        <div className="mt-2.5 flex h-11 items-center justify-between gap-3 rounded-[0.9rem] border border-[#e7e7e0] bg-white px-3">
          <span className={label}>{sparkLabel}</span>
          <Spark values={spark} />
        </div>
      )}
    </div>
  );
}

function MiniBars({ values, labels }: { values: number[]; labels: string[] }) {
  const max = Math.max(...values);
  return (
    <div aria-hidden>
      <div className="flex h-[4.2rem] items-end gap-2 border-b border-[#e6e6e0]">
        {values.map((v, i) => (
          <div key={i} className={`flex-1 rounded-t-[5px] ${i === values.length - 1 ? "bg-[linear-gradient(180deg,#2b2b2b,#141414)]" : "bg-[linear-gradient(180deg,#d8d8d0,#bfbfb5)]"}`}
            style={{ height: `${Math.max(8, (v / max) * 100)}%` }} />
        ))}
      </div>
      <div className="mt-1.5 flex gap-2">
        {labels.map((l) => (
          <span key={l} className="flex-1 truncate text-center text-[0.62rem] text-[#8a8a84]">{l}</span>
        ))}
      </div>
    </div>
  );
}

export function CleanCover({ motif, name }: { motif: string; name: string }) {
  switch (motif) {
    case "finance":
      return (
        <CoverShell title={name} kpis={[["Saved · Dec", "AED 12,975"], ["Savings rate", "66.9%"]]} spark={[9.8,11,12.1,12.975]} sparkLabel="Savings trend">
          <p className={`${label} mb-2.5`}>Expenses by category · AED 6,432</p>
          <MiniBars values={[4200, 980, 560, 692]} labels={["Housing", "Groceries", "Dining", "Other"]} />
        </CoverShell>
      );
    case "pipeline":
      return (
        <CoverShell title={name} kpis={[["Open pipeline", "AED 267,000"], ["Won", "AED 77,000"]]} spark={[4,6,9,7]} sparkLabel="New leads">
          <p className={`${label} mb-2.5`}>Leads by stage · 16 leads</p>
          <MiniBars values={[3, 3, 3, 2, 2, 2]} labels={["New", "Contact", "Qualify", "Call", "Proposal", "Won"]} />
        </CoverShell>
      );
    case "dashboard":
      return (
        <CoverShell title={name} kpis={[["Retainers", "AED 65,000/mo"], ["Outstanding", "AED 88,500"]]} spark={[45,37,14]} sparkLabel="Collected">
          <p className={`${label} mb-2.5`}>Billed vs collected · AED thousands</p>
          <GroupedBars compact labels={["Nov", "Dec", "Jan"]} a={[45, 86.5, 53]} b={[45, 37, 14]} aName="Billed" bName="Collected" />
        </CoverShell>
      );
    case "onboarding":
      return (
        <CoverShell title={name} kpis={[["Onboarding now", "6 clients"], ["Missing items", "14"]]} spark={[3,4,1]} sparkLabel="New clients">
          <p className={`${label} mb-2.5`}>Checklist progress by client</p>
          <div className="space-y-2.5">
            <Progress label="Care Clinic" value={88} note="7 of 8" />
            <Progress label="Palm Hospitality" value={50} note="4 of 8" />
            <Progress label="City Property" value={12} note="1 of 8" />
          </div>
        </CoverShell>
      );
    case "planner":
      return (
        <CoverShell title={name} kpis={[["Active projects", "2"], ["Outstanding", "AED 12,000"]]} spark={[8,6]} sparkLabel="Tasks due">
          <p className={`${label} mb-2.5`}>Project progress</p>
          <div className="space-y-2.5">
            <Progress label="Northwind" value={100} note="Launched" />
            <Progress label="Aurora" value={40} note="21 days left" />
            <Progress label="Palm Retail" value={19} note="35 days left" />
          </div>
        </CoverShell>
      );
    case "calendar":
      return (
        <CoverShell title={name} kpis={[["Reach", "20,000"], ["Engagement", "9.7%"]]} spark={[7.9,11.4,9.7]} sparkLabel="Engagement rate">
          <p className={`${label} mb-2.5`}>Publishing week · 12 AI prompts</p>
          <div className="grid grid-cols-7 gap-1.5" aria-hidden>
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <div key={i} className="rounded-lg bg-[#f4f4f0] p-1.5 text-center">
                <p className="text-[0.62rem] font-semibold text-[#8a8a84]">{d}</p>
                <div className={`mx-auto mt-1.5 h-4 rounded ${[0, 2, 3, 4, 6].includes(i) ? "bg-[#141414]" : "bg-[#d8d8d2]"}`} />
              </div>
            ))}
          </div>
        </CoverShell>
      );
    case "store":
      return (
        <CoverShell title={name} kpis={[["Readiness", "39%"], ["Budget left", "AED 10,750"]]} spark={[4.4,7.85,2]} sparkLabel="Actual spend">
          <p className={`${label} mb-2.5`}>Launch readiness by workstream</p>
          <div className="space-y-2.5">
            <Progress label="Test orders" value={63} note="5 of 8" />
            <Progress label="Store setup" value={55} note="6 of 11" />
            <Progress label="Products" value={40} note="4 of 10" />
          </div>
        </CoverShell>
      );
    case "workflow":
      return (
        <CoverShell title={name} kpis={[["Hours saved", "136.83"], ["Net value", "AED 8,160"]]} spark={[20.66,55.34,60.83]} sparkLabel="Hours saved">
          <p className={`${label} mb-2.5`}>Net value by month · Example inputs</p>
          <Line compact labels={["Dec", "Jan", "Feb"]} values={[1310, 3230, 3620]} format={(v) => `AED ${v.toLocaleString()}`} />
        </CoverShell>
      );
    case "checklist":
      return (
        <CoverShell title={name} kpis={[["Net money", "AED 14,080"], ["Pipeline", "AED 26,800"]]} spark={[5220,5880,2980]} sparkLabel="Net kept">
          <p className={`${label} mb-2.5`}>Money in vs out · AED thousands</p>
          <GroupedBars compact labels={["Nov", "Dec", "Jan"]} a={[8.5, 10.2, 3.5]} b={[3.28, 4.32, 0.52]} aName="Income" bName="Expenses" />
        </CoverShell>
      );
    case "bundle":
      return (
        <CoverShell title={name} kpis={[["Systems", "9 included"], ["Setup done", "4 of 20"]]} spark={[4,5,5,6]} sparkLabel="Setup tasks">
          <p className={`${label} mb-2.5`}>Setup progress</p>
          <div className="space-y-2.5">
            <Progress label="Starter Kit" value={100} note="Live" />
            <Progress label="Lead CRM" value={70} note="Demo mode" />
            <Progress label="Personal Finance" value={40} note="In setup" />
          </div>
        </CoverShell>
      );
    default:
      return (
        <CoverShell title={name} kpis={[["Status", "Visual QA"], ["Data", "Demo"]]}>
          <p className={`text-sm ${muted}`}>Preview · Demo data</p>
        </CoverShell>
      );
  }
}
