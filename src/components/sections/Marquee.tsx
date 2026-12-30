export default function Marquee({ items, dark = false, bordered = true, className = "" }: { items: readonly string[]; dark?: boolean; bordered?: boolean; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee-focus-pause relative overflow-hidden py-7 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${bordered ? `border-y ${dark ? "border-line-dark" : "border-line"}` : ""} ${className}`}>
      {/* Spacing lives inside each item (pr-12), not as a container gap, so the
          duplicated half is exactly 50% of the track and the loop has no jump. */}
      <div className="flex w-max animate-marquee whitespace-nowrap motion-reduce:animate-none">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 pr-12 font-display text-[clamp(1.25rem,0.9rem+1.1vw,2rem)] text-mute" aria-hidden={i >= items.length}>
            {t}
            <span className={`inline-block h-1.5 w-1.5 rounded-full ${dark ? "bg-stone" : "bg-ash"}`} />
          </span>
        ))}
      </div>
    </div>
  );
}
