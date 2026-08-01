import { BadgeCheck, ShieldCheck, Smartphone } from "lucide-react";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Orçamentos mais profissionais",
    description: "Um documento organizado e com boa aparência, sem esforço extra.",
  },
  {
    icon: ShieldCheck,
    title: "Mais confiança para seus clientes",
    description: "Propostas claras passam mais segurança na hora de fechar o serviço.",
  },
  {
    icon: Smartphone,
    title: "Criação rápida pelo celular",
    description: "Preencha e envie um orçamento direto do seu telefone, em qualquer lugar.",
  },
];

export function Benefits() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {benefits.map((benefit) => (
          <div key={benefit.title} className="rounded-xl border border-border bg-white p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <benefit.icon size={18} />
            </div>
            <h3 className="mt-4 text-base font-semibold text-ink">{benefit.title}</h3>
            <p className="mt-2 text-sm text-slate">{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
