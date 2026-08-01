import { Budget } from "@/lib/types";
import { ClassicPdfDocument } from "./templates/ClassicPdfDocument";

interface Props {
  budget: Budget;
}

/**
 * Only "classic" is implemented today. When a new template is added to
 * lib/templates/registry.ts, add its case here (and to BudgetPreview.tsx).
 */
export function BudgetPdfDocument({ budget }: Props) {
  switch (budget.templateId) {
    case "classic":
    default:
      return <ClassicPdfDocument budget={budget} />;
  }
}
