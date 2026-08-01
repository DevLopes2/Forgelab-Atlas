import { Plus, Wrench } from "lucide-react";
import { SectionCard } from "@/components/shared/SectionCard";
import { Button } from "@/components/ui/button";
import { ServiceItemRow } from "./ServiceItemRow";
import { ServiceItem } from "@/lib/types";

interface ServiceItemsFormProps {
  items: ServiceItem[];
  onAdd: () => void;
  onUpdate: (id: string, changes: Partial<ServiceItem>) => void;
  onRemove: (id: string) => void;
}

export function ServiceItemsForm({ items, onAdd, onUpdate, onRemove }: ServiceItemsFormProps) {
  return (
    <SectionCard icon={Wrench} title="Serviços" description="Adicione um ou mais itens ao orçamento">
      <div className="space-y-3">
        {items.map((item, index) => (
          <ServiceItemRow
            key={item.id}
            item={item}
            index={index}
            onChange={(changes) => onUpdate(item.id, changes)}
            onRemove={() => onRemove(item.id)}
            canRemove={items.length > 0}
          />
        ))}
      </div>
      <Button type="button" variant="outline" size="sm" className="mt-3 w-full" onClick={onAdd}>
        <Plus size={15} />
        Adicionar serviço
      </Button>
    </SectionCard>
  );
}
