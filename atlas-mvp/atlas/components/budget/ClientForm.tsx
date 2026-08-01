import { User } from "lucide-react";
import { SectionCard } from "@/components/shared/SectionCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Client } from "@/lib/types";

interface ClientFormProps {
  client: Client;
  onChange: (payload: Partial<Client>) => void;
}

export function ClientForm({ client, onChange }: ClientFormProps) {
  return (
    <SectionCard icon={User} title="Dados do cliente">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="client-name">Nome do cliente</Label>
          <Input
            id="client-name"
            placeholder="Nome completo"
            value={client.name}
            onChange={(e) => onChange({ name: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="client-phone">Telefone</Label>
          <Input
            id="client-phone"
            placeholder="(11) 91234-5678"
            value={client.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
          />
        </div>
      </div>
    </SectionCard>
  );
}
