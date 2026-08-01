"use client";

import { ImagePlus, X } from "lucide-react";
import { useLogoUpload } from "@/hooks/useLogoUpload";
import { Label } from "@/components/ui/label";

interface LogoUploadProps {
  logo: string | null;
  onChange: (dataUrl: string | null) => void;
}

export function LogoUpload({ logo, onChange }: LogoUploadProps) {
  const { handleFile, error } = useLogoUpload(onChange);

  return (
    <div>
      <Label>Logo (opcional)</Label>
      {logo ? (
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="Logo do prestador" className="h-14 w-14 rounded-lg border border-border object-contain bg-white p-1" />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-slate hover:bg-paper"
          >
            <X size={14} />
            Remover
          </button>
        </div>
      ) : (
        <label className="flex h-14 w-fit min-w-[10rem] cursor-pointer items-center gap-2 rounded-lg border border-dashed border-border px-3 text-xs font-medium text-slate transition-colors hover:border-accent hover:text-accent">
          <ImagePlus size={16} />
          Enviar imagem
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          />
        </label>
      )}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}
