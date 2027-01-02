import { FinancePreview } from "@/components/sections/previews/CleanPreviews";

export default function FinanceDashboardPreview({ compact = false }: { compact?: boolean }) {
  return <FinancePreview compact={compact} />;
}
