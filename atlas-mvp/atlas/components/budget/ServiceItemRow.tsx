import { Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ServiceItem } from "@/lib/types";
import { itemTotal } from "@/lib/calculations";
import { formatCurrency } from "@/utils/formatCurrency";

interface ServiceItemRowProps {
  item: ServiceItem;
  index: number;
  onChange: (changes: Partial<ServiceItem>) => void;
  onRemove: () => void;
  canRemove: boolean;
}

export function ServiceItemRow({ item, index, onChange, onRemove, canRemove }: ServiceItemRowProps) {
  return (
    <div className="rounded-lg border border-border p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate">Serviço {index + 1}</span>
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label="Remover serviço"
            className="rounded-md p-1.5 text-slate-light hover:bg-paper hover:text-danger"
          >
            <Trash2 size={15} />
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label>Nome do serviço</Label>
          <Input
            placeholder="Ex: Pintura de sala"
            value={item.name}
            onChange={(e) => onChange({ name: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <Label>Descrição</Label>
          <Input
            placeholder="Detalhes do que está incluso"
            value={item.description}
            onChange={(e) => onChange({ description: e.target.value })}
          />
        </div>
        <div>
          <Label>Quantidade</Label>
          <Input
            type="number"
            min={0}
            step="any"
            value={item.quantity}
            onChange={(e) => onChange({ quantity: Number(e.target.value) })}
          />
        </div>
        <div>
          <Label>Valor unitário (R$)</Label>
          <Input
            type="number"
            min={0}
            step="0.01"
            value={item.unitPrice}
            onChange={(e) => onChange({ unitPrice: Number(e.target.value) })}
          />
        </div>
      </div>
      <p className="mt-3 text-right text-sm text-slate">
        Total do item: <span className="font-semibold text-ink">{formatCurrency(itemTotal(item))}</span>
      </p>
    </div>
  );
}
