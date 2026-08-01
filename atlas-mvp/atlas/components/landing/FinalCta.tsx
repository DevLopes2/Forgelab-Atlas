import Link from "next/link";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="border-t border-border bg-ink">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">Comece seu primeiro orçamento agora.</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/70">
          Grátis, sem cadastro. Preencha, visualize e envie em minutos.
        </p>
        <div className="mt-8 flex justify-center">
          <Link href="/criar">
            <Button size="lg" variant="primary">
              Criar orçamento grátis
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
