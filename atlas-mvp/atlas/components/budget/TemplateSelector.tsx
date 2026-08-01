import { LayoutTemplate } from "lucide-react";
import { SectionCard } from "@/components/shared/SectionCard";
import { budgetTemplates } from "@/lib/templates/registry";
import { TemplateId } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TemplateSelectorProps {
  value: TemplateId;
  onChange: (id: TemplateId) => void;
}

export function TemplateSelector({ value, onChange }: TemplateSelectorProps) {
  return (
    <SectionCard icon={LayoutTemplate} title="Modelo do orçamento">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {budgetTemplates.map((template) => (
          <button
            key={template.id}
            type="button"
            disabled={!template.available}
            onClick={() => onChange(template.id)}
            className={cn(
              "rounded-lg border p-3 text-left transition-colors",
              template.available ? "cursor-pointer hover:border-accent" : "cursor-not-allowed opacity-50",
              value === template.id && template.available
                ? "border-accent bg-accent-soft"
                : "border-border bg-white"
            )}
          >
            <p className="text-sm font-medium text-ink">{template.name}</p>
            <p className="mt-0.5 text-xs text-slate">{template.description}</p>
          </button>
        ))}
      </div>
    </SectionCard>
  );
}
