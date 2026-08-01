import { Budget } from "@/lib/types";
import { ClassicPreview } from "./templates/ClassicPreview";

interface Props {
  budget: Budget;
}

/**
 * Only "classic" is implemented today. When a new template is added to
 * lib/templates/registry.ts, add its case here (and to BudgetPdfDocument.tsx).
 */
function TemplateSwitch({ budget }: Props) {
  switch (budget.templateId) {
    case "classic":
    default:
      return <ClassicPreview budget={budget} />;
  }
}

export function BudgetPreview({ budget }: Props) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-document sm:p-9">
      <TemplateSwitch budget={budget} />
    </div>
  );
}
