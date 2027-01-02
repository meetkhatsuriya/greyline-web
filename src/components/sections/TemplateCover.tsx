import type { TemplateMotif } from "@/content/templates";
import { CleanCover } from "@/components/sections/previews/CleanPreviews";

/**
 * Mini Notion page thumbnail rebuilt from the actual build structure.
 * Replica with demo data, not a screenshot.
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
      aria-label={`${name} Notion template preview`}
      className="relative w-full overflow-hidden border border-line bg-white"
    >
      <div aria-hidden>
        <CleanCover motif={motif} name={name} />
      </div>
    </div>
  );
}
