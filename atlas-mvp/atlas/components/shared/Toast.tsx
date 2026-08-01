"use client";

import { CheckCircle2, AlertCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string;
  variant: "success" | "error";
  onDismiss: () => void;
}

export function Toast({ message, variant, onDismiss }: ToastProps) {
  const Icon = variant === "success" ? CheckCircle2 : AlertCircle;

  return (
    <div
      role="status"
      className={cn(
        "fixed left-1/2 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 animate-fade-up items-start gap-2 rounded-lg border px-4 py-3 text-sm shadow-card",
        variant === "success" ? "border-success/20 bg-white text-success" : "border-danger/20 bg-white text-danger"
      )}
    >
      <Icon size={18} className="mt-0.5 shrink-0" />
      <p className="flex-1 text-ink">{message}</p>
      <button onClick={onDismiss} aria-label="Fechar" className="text-slate-light hover:text-ink">
        <X size={16} />
      </button>
    </div>
  );
}
