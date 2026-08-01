import { Briefcase } from "lucide-react";
import { SectionCard } from "@/components/shared/SectionCard";
import { LogoUpload } from "@/components/shared/LogoUpload";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Provider } from "@/lib/types";

interface ProviderFormProps {
  provider: Provider;
  onChange: (payload: Partial<Provider>) => void;
}

export function ProviderForm({ provider, onChange }: ProviderFormProps) {
  return (
    <SectionCard icon={Briefcase} title="Seus dados" description="Como você aparece no orçamento">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="provider-name">Nome da empresa ou profissional</Label>
          <Input
            id="provider-name"
            placeholder="Ex: João Pintor Profissional"
            value={provider.name}
            onChange={(e) => onChange({ name: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="provider-phone">Telefone</Label>
          <Input
            id="provider-phone"
            placeholder="(11) 98765-4321"
            value={provider.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="provider-email">Email</Label>
          <Input
            id="provider-email"
            type="email"
            placeholder="voce@email.com"
            value={provider.email}
            onChange={(e) => onChange({ email: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="provider-address">Endereço</Label>
          <Input
            id="provider-address"
            placeholder="Rua, número - Cidade/UF"
            value={provider.address}
            onChange={(e) => onChange({ address: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <LogoUpload logo={provider.logo} onChange={(logo) => onChange({ logo })} />
        </div>
      </div>
    </SectionCard>
  );
}
