/** "(01) - Label" with the signature grey line. */
export default function SectionLabel({ index, children, dark = false, className = "" }: { index?: string; children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${dark ? "text-ash" : "text-mute"} ${className}`}>
      {index && <span className="eyebrow">({index})</span>}
      <span className={`h-px w-10 ${dark ? "bg-line-dark" : "bg-line"}`} aria-hidden />
      <span className="eyebrow">{children}</span>
    </div>
  );
}
