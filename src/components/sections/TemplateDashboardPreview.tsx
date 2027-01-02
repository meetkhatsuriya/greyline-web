import {
  AgencyPreview,
  AiWorkflowPreview,
  BundlePreview,
  ContentPreview,
  EcommercePreview,
  OnboardingPreview,
  StarterPreview,
  WebsitePlannerPreview,
} from "@/components/sections/previews/CleanPreviews";

const previews: Record<string, () => React.JSX.Element> = {
  "agency-operations-dashboard": AgencyPreview,
  "client-onboarding-os": OnboardingPreview,
  "website-project-planner": WebsitePlannerPreview,
  "content-calendar-ai-prompts": ContentPreview,
  "ecommerce-launch-planner": EcommercePreview,
  "ai-automation-workflow-library": AiWorkflowPreview,
  "greyline-starter-kit-free": StarterPreview,
  "greyline-templates-bundle": BundlePreview,
};

export function hasDistinctPreview(slug: string) {
  return slug in previews;
}

export default function TemplateDashboardPreview({ slug }: { slug: string }) {
  const Preview = previews[slug];
  return Preview ? <Preview /> : null;
}
