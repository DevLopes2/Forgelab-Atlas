import { Budget } from "@/lib/types";
import { itemTotal, subtotal, total } from "@/lib/calculations";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

interface Props {
  budget: Budget;
}

export function ClassicPreview({ budget }: Props) {
  const { provider, client, meta, items, extra } = budget;

  return (
    <div className="font-serif text-ink">
      <div className="flex items-start justify-between gap-4 border-b-2 border-ink pb-5">
        <div>
          {provider.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={provider.logo} alt="Logo" className="mb-2 h-12 w-12 object-contain" />
          )}
          <p className="text-base font-semibold leading-tight">{provider.name || "Seu nome ou empresa"}</p>
          <p className="mt-1 text-xs text-slate">{provider.phone}</p>
          <p className="text-xs text-slate">{provider.email}</p>
          <p className="text-xs text-slate">{provider.address}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold tracking-wide">ORÇAMENTO</p>
          <p className="mt-1 text-xs text-slate">Nº {meta.number || "-"}</p>
          {meta.date && <p className="text-xs text-slate">Data: {formatDate(meta.date)}</p>}
          {meta.validUntil && <p className="text-xs text-slate">Válido até: {formatDate(meta.validUntil)}</p>}
        </div>
      </div>

      <div className="mt-5">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate">Cliente</p>
        <p className="mt-1 text-sm">{client.name || "Nome do cliente"}</p>
        {client.phone && <p className="text-xs text-slate">{client.phone}</p>}
      </div>

      <div className="mt-6">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-slate">Serviços</p>
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-left text-[10px] uppercase tracking-wide text-slate">
              <th className="pb-2 font-semibold">Serviço</th>
              <th className="pb-2 text-right font-semibold">Qtd</th>
              <th className="pb-2 text-right font-semibold">Valor unit.</th>
              <th className="pb-2 text-right font-semibold">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr>
                <td colSpan={4} className="py-4 text-center text-xs text-slate-light">
                  Adicione serviços para ver o orçamento aqui.
                </td>
              </tr>
            )}
            {items.map((item) => (
              <tr key={item.id} className="border-b border-border align-top">
                <td className="py-2.5 pr-2">
                  <p>{item.name || "Serviço"}</p>
                  {item.description && <p className="mt-0.5 text-xs text-slate">{item.description}</p>}
                </td>
                <td className="py-2.5 text-right">{item.quantity}</td>
                <td className="py-2.5 text-right">{formatCurrency(item.unitPrice)}</td>
                <td className="py-2.5 text-right font-medium">{formatCurrency(itemTotal(item))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex justify-end">
        <div className="w-48">
          <div className="flex justify-between text-sm text-slate">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal(items))}</span>
          </div>
          <div className="mt-2 flex justify-between border-t-2 border-ink pt-2 text-base font-bold">
            <span>Total</span>
            <span>{formatCurrency(total(items))}</span>
          </div>
        </div>
      </div>

      {(extra.deadline || extra.paymentMethod) && (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {extra.deadline && (
            <div className="rounded-lg bg-paper p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate">Prazo de execução</p>
              <p className="mt-1 text-sm">{extra.deadline}</p>
            </div>
          )}
          {extra.paymentMethod && (
            <div className="rounded-lg bg-paper p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate">Forma de pagamento</p>
              <p className="mt-1 text-sm">{extra.paymentMethod}</p>
            </div>
          )}
        </div>
      )}

      {extra.notes && (
        <div className="mt-4">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-slate">Observações</p>
          <p className="mt-1 text-sm text-slate">{extra.notes}</p>
        </div>
      )}

      <p className="mt-8 text-center text-[10px] text-slate-light">Orçamento gerado com Atlas · ForgeLab</p>
    </div>
  );
}
