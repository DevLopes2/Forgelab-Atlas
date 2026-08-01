"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { pdf } from "@react-pdf/renderer";
import { LoadingButton } from "@/components/shared/LoadingButton";
import { BudgetPdfDocument } from "@/components/pdf/BudgetPdfDocument";
import { Budget } from "@/lib/types";

interface DownloadPdfButtonProps {
  budget: Budget;
  disabled?: boolean;
  onError?: (message: string) => void;
}

export function DownloadPdfButton({ budget, disabled, onError }: DownloadPdfButtonProps) {
  const [loading, setLoading] = useState(false);

  async function handleDownload() {
    setLoading(true);
    try {
      const blob = await pdf(<BudgetPdfDocument budget={budget} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const fileName = `orcamento-${budget.meta.number || "atlas"}.pdf`;
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Falha ao gerar PDF:", err);
      onError?.("Não foi possível gerar o PDF. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <LoadingButton
      type="button"
      variant="primary"
      loading={loading}
      loadingText="Gerando PDF..."
      disabled={disabled}
      onClick={handleDownload}
    >
      <Download size={16} />
      Baixar orçamento em PDF
    </LoadingButton>
  );
}
