import { TemplateId } from "../types";

export interface BudgetTemplateDefinition {
  id: TemplateId;
  name: string;
  description: string;
  /** Templates with available: false show as "em breve" and can't be selected yet. */
  available: boolean;
}

/**
 * Single source of truth for which budget layouts exist.
 * Both the on-screen preview (components/budget/BudgetPreview.tsx) and the
 * PDF output (components/pdf/BudgetPdfDocument.tsx) switch on `templateId`
 * using this same id — add a new entry here plus a case in both files to
 * ship a new template.
 */
export const budgetTemplates: BudgetTemplateDefinition[] = [
  {
    id: "classic",
    name: "Clássico",
    description: "Layout limpo e atemporal, ideal para qualquer tipo de serviço.",
    available: true,
  },
  {
    id: "modern",
    name: "Moderno",
    description: "Mais cor e destaque visual. Em breve.",
    available: false,
  },
];

export function getTemplate(id: TemplateId): BudgetTemplateDefinition {
  return budgetTemplates.find((t) => t.id === id) ?? budgetTemplates[0];
}
