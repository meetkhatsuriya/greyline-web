import type { TemplateMotif } from "@/content/templates";
import { CleanCover } from "@/components/sections/previews/CleanPreviews";

/**
 * Calm monochrome cover for a template: one signature element,
 * large title area and generous space. Drawn mockup, not a screenshot.
 */
export default function TemplateCover({
  motif,
  name,
}: {
  motif: TemplateMotif;
  name: string;
  large?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={`${name} Notion template preview mockup`}
      className="relative h-[23.5rem] w-full overflow-hidden border border-line bg-[#fafaf8] sm:h-[24rem]"
    >
      <div aria-hidden className="absolute inset-0">
        <CleanCover motif={motif} name={name} />
      </div>
    </div>
  );
}
