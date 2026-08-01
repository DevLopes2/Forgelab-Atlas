import { FileText } from "lucide-react";
import { SectionCard } from "@/components/shared/SectionCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BudgetMeta } from "@/lib/types";

interface BudgetMetaFormProps {
  meta: BudgetMeta;
  onChange: (payload: Partial<BudgetMeta>) => void;
}

export function BudgetMetaForm({ meta, onChange }: BudgetMetaFormProps) {
  return (
    <SectionCard icon={FileText} title="Dados do orçamento">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="budget-number">Número</Label>
          <Input
            id="budget-number"
            placeholder="0001"
            value={meta.number}
            onChange={(e) => onChange({ number: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="budget-date">Data</Label>
          <Input
            id="budget-date"
            type="date"
            value={meta.date}
            onChange={(e) => onChange({ date: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="budget-valid-until">Válido até</Label>
          <Input
            id="budget-valid-until"
            type="date"
            value={meta.validUntil}
            onChange={(e) => onChange({ validUntil: e.target.value })}
          />
        </div>
      </div>
    </SectionCard>
  );
}
