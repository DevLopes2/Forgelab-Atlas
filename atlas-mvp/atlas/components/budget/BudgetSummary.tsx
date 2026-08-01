"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DownloadPdfButton } from "@/components/shared/DownloadPdfButton";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { Budget } from "@/lib/types";
import { formatCurrency } from "@/utils/formatCurrency";

interface BudgetSummaryProps {
  budget: Budget;
  total: number;
  isReadyForExport: boolean;
  onLoadExample: () => void;
  onExportError: (message: string) => void;
}

export function BudgetSummary({ budget, total, isReadyForExport, onLoadExample, onExportError }: BudgetSummaryProps) {
  return (
    <div className="sticky bottom-0 left-0 right-0 z-20 border-t border-border bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between sm:block">
          <span className="text-xs text-slate">Total do orçamento</span>
          <p className="text-lg font-bold text-ink sm:mt-0.5">{formatCurrency(total)}</p>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <Button type="button" variant="ghost" size="sm" onClick={onLoadExample}>
            <Sparkles size={15} />
            Carregar exemplo
          </Button>
          <WhatsAppButton clientPhone={budget.client.phone} disabled={!isReadyForExport} />
          <DownloadPdfButton budget={budget} disabled={!isReadyForExport} onError={onExportError} />
        </div>
      </div>
    </div>
  );
}
