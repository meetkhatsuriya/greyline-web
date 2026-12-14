import { MARK, WORDMARK } from "./paths";

type Props = { variant?: "wordmark" | "mark"; className?: string; title?: string };

/** The supplied Greyline Web logo, vectorised. Colour follows `currentColor`. */
export default function Logo({ variant = "wordmark", className, title = "Greyline Web" }: Props) {
  const g = variant === "mark" ? MARK : WORDMARK;
  return (
    <svg viewBox={`0 0 ${g.w} ${g.h}`} className={className} role="img" aria-label={title} fill="currentColor">
      <path fillRule="evenodd" d={g.d} />
    </svg>
  );
}
