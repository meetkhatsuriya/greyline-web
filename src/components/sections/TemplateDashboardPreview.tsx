/**
 * Distinct template previews for templates 03 to 10.
 *
 * Each template has its own bespoke preview design, layout and widgets,
 * appropriate to its job. There is no shared dashboard layout here:
 * 03 agency control room, 04 onboarding journey, 05 website build studio,
 * 06 publishing newsroom, 07 commerce launch board, 08 automation
 * blueprint, 09 beginner starter hub, 10 bundle library shelf.
 *
 * Greyline monochrome only: black, white and grey. Figures are the
 * labelled demo QA totals from each template blueprint. These are CSS
 * and SVG preview mockups, not screenshots of the Notion workspace.
 */

import AgencyOperationsPreview from "@/components/sections/previews/AgencyOperationsPreview";
import ClientOnboardingPreview from "@/components/sections/previews/ClientOnboardingPreview";
import WebsiteProjectPlannerPreview from "@/components/sections/previews/WebsiteProjectPlannerPreview";
import ContentCalendarPreview from "@/components/sections/previews/ContentCalendarPreview";
import EcommerceLaunchPreview from "@/components/sections/previews/EcommerceLaunchPreview";
import AiWorkflowLibraryPreview from "@/components/sections/previews/AiWorkflowLibraryPreview";
import StarterKitPreview from "@/components/sections/previews/StarterKitPreview";
import BundlePreview from "@/components/sections/previews/BundlePreview";

const distinctPreviews: Record<string, () => React.JSX.Element> = {
  "agency-operations-dashboard": AgencyOperationsPreview,
  "client-onboarding-os": ClientOnboardingPreview,
  "website-project-planner": WebsiteProjectPlannerPreview,
  "content-calendar-ai-prompts": ContentCalendarPreview,
  "ecommerce-launch-planner": EcommerceLaunchPreview,
  "ai-automation-workflow-library": AiWorkflowLibraryPreview,
  "greyline-starter-kit-free": StarterKitPreview,
  "greyline-templates-bundle": BundlePreview,
};

export function hasDistinctPreview(slug: string): boolean {
  return slug in distinctPreviews;
}

export default function TemplateDashboardPreview({ slug }: { slug: string }) {
  const Preview = distinctPreviews[slug];
  if (!Preview) return null;
  return <Preview />;
}
