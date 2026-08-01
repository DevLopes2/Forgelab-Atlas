import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-slate">
          Feito para prestadores de serviço
        </span>
        <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
          Crie orçamentos profissionais em minutos.
        </h1>
        <p className="mt-4 text-base text-slate sm:text-lg">
          Transforme seus serviços em propostas organizadas e envie para seus clientes.
        </p>
        <div className="mt-8 flex justify-center">
          <Link href="/criar">
            <Button size="lg">
              Criar orçamento grátis
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-3xl rounded-xl border border-border bg-white p-4 shadow-document sm:p-6">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <p className="text-sm font-semibold text-ink">Orçamento Nº 0001</p>
            <p className="text-xs text-slate">João Pintor Profissional</p>
          </div>
          <span className="rounded-md bg-accent-soft px-2 py-1 text-xs font-medium text-accent">Pronto para enviar</span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex justify-between text-sm text-ink">
            <span>Pintura de sala e corredor</span>
            <span className="text-slate">R$ 1.710,00</span>
          </div>
          <div className="flex justify-between text-sm text-ink">
            <span>Pintura de teto</span>
            <span className="text-slate">R$ 750,00</span>
          </div>
        </div>
        <div className="mt-3 flex justify-between border-t border-border pt-3 text-sm font-bold text-ink">
          <span>Total</span>
          <span>R$ 2.460,00</span>
        </div>
      </div>
    </section>
  );
}
