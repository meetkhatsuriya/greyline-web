import { brandIcons } from "@/content/brandIcons";

export type BrandName = keyof typeof brandIcons;

/** A brand logo glyph (simple-icons), in the brand colour or a given colour. */
export default function BrandGlyph({ name, size = 64, color, className }: { name: BrandName; size?: number; color?: string; className?: string }) {
  const icon = brandIcons[name];
  return (
    <svg role="img" aria-label={icon.title} viewBox="0 0 24 24" width={size} height={size} className={className} fill={color ?? icon.hex}>
      <path d={icon.path} />
    </svg>
  );
}
