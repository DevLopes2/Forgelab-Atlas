"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Eye, Pencil } from "lucide-react";
import { useBudgetForm } from "@/hooks/useBudgetForm";
import { ProviderForm } from "@/components/budget/ProviderForm";
import { ClientForm } from "@/components/budget/ClientForm";
import { BudgetMetaForm } from "@/components/budget/BudgetMetaForm";
import { ServiceItemsForm } from "@/components/budget/ServiceItemsForm";
import { ExtraInfoForm } from "@/components/budget/ExtraInfoForm";
import { TemplateSelector } from "@/components/budget/TemplateSelector";
import { BudgetPreview } from "@/components/budget/BudgetPreview";
import { BudgetSummary } from "@/components/budget/BudgetSummary";
import { Toast } from "@/components/shared/Toast";
import { cn } from "@/lib/utils";

type MobileTab = "editar" | "visualizar";

export default function CriarOrcamentoPage() {
  const {
    budget,
    totals,
    setProvider,
    setClient,
    setMeta,
    setExtra,
    setTemplate,
    addItem,
    updateItem,
    removeItem,
    loadExample,
  } = useBudgetForm();

  const [mobileTab, setMobileTab] = useState<MobileTab>("editar");
  const [toast, setToast] = useState<{ message: string; variant: "success" | "error" } | null>(null);

  const isReadyForExport = budget.provider.name.trim().length > 0 && budget.items.length > 0;

  function handleLoadExample() {
    loadExample();
    setToast({ message: "Orçamento de exemplo carregado.", variant: "success" });
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      {toast && <Toast message={toast.message} variant={toast.variant} onDismiss={() => setToast(null)} />}

      <header className="sticky top-0 z-20 border-b border-border bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-1.5 text-sm font-medium text-slate hover:text-ink">
            <ArrowLeft size={16} />
            Atlas
          </Link>

          <div className="flex gap-1 rounded-lg border border-border bg-white p-1 sm:hidden">
            <button
              onClick={() => setMobileTab("editar")}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                mobileTab === "editar" ? "bg-accent-soft text-accent" : "text-slate"
              )}
            >
              <Pencil size={13} />
              Editar
            </button>
            <button
              onClick={() => setMobileTab("visualizar")}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                mobileTab === "visualizar" ? "bg-accent-soft text-accent" : "text-slate"
              )}
            >
              <Eye size={13} />
              Visualizar
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-2">
        <div className={cn("space-y-4", mobileTab === "visualizar" && "hidden lg:block")}>
          <TemplateSelector value={budget.templateId} onChange={setTemplate} />
          <ProviderForm provider={budget.provider} onChange={setProvider} />
          <ClientForm client={budget.client} onChange={setClient} />
          <BudgetMetaForm meta={budget.meta} onChange={setMeta} />
          <ServiceItemsForm items={budget.items} onAdd={addItem} onUpdate={updateItem} onRemove={removeItem} />
          <ExtraInfoForm extra={budget.extra} onChange={setExtra} />
        </div>

        <div className={cn(mobileTab === "editar" && "hidden lg:block")}>
          <div className="lg:sticky lg:top-20">
            <BudgetPreview budget={budget} />
          </div>
        </div>
      </div>

      <BudgetSummary
        budget={budget}
        total={totals.total}
        isReadyForExport={isReadyForExport}
        onLoadExample={handleLoadExample}
        onExportError={(message) => setToast({ message, variant: "error" })}
      />
    </div>
  );
}
