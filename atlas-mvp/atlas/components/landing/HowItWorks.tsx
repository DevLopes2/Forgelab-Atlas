import { ClipboardEdit, FileCheck2, Send } from "lucide-react";

const steps = [
  {
    icon: ClipboardEdit,
    title: "Preencha os dados do serviço",
    description: "Informe seus dados, os do cliente e os serviços com valores.",
  },
  {
    icon: FileCheck2,
    title: "Gere um orçamento profissional",
    description: "Veja a prévia em tempo real e baixe em PDF.",
  },
  {
    icon: Send,
    title: "Envie para seu cliente",
    description: "Compartilhe direto pelo WhatsApp em um clique.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="text-center text-2xl font-bold text-ink sm:text-3xl">Como funciona</h2>
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="relative text-center sm:text-left">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-accent sm:mx-0">
                <step.icon size={20} />
              </div>
              <p className="mt-4 text-xs font-semibold text-accent">Passo {index + 1}</p>
              <h3 className="mt-1 text-base font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-slate">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
