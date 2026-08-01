import { ClipboardList } from "lucide-react";
import { SectionCard } from "@/components/shared/SectionCard";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ExtraInfo } from "@/lib/types";

interface ExtraInfoFormProps {
  extra: ExtraInfo;
  onChange: (payload: Partial<ExtraInfo>) => void;
}

export function ExtraInfoForm({ extra, onChange }: ExtraInfoFormProps) {
  return (
    <SectionCard icon={ClipboardList} title="Informações extras">
      <div className="grid grid-cols-1 gap-4">
        <div>
          <Label htmlFor="extra-deadline">Prazo de execução</Label>
          <Input
            id="extra-deadline"
            placeholder="Ex: 5 dias úteis após aprovação"
            value={extra.deadline}
            onChange={(e) => onChange({ deadline: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="extra-payment">Forma de pagamento</Label>
          <Input
            id="extra-payment"
            placeholder="Ex: 50% de entrada + 50% na conclusão"
            value={extra.paymentMethod}
            onChange={(e) => onChange({ paymentMethod: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="extra-notes">Observações</Label>
          <Textarea
            id="extra-notes"
            rows={3}
            placeholder="Informações adicionais para o cliente"
            value={extra.notes}
            onChange={(e) => onChange({ notes: e.target.value })}
          />
        </div>
      </div>
    </SectionCard>
  );
}
