"use client";

import { useCallback, useState } from "react";

export function useLogoUpload(onChange: (dataUrl: string | null) => void) {
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    (file: File | null) => {
      setError(null);
      if (!file) {
        onChange(null);
        return;
      }
      if (!file.type.startsWith("image/")) {
        setError("Envie um arquivo de imagem (PNG ou JPG).");
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        setError("A imagem deve ter até 2MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => onChange(reader.result as string);
      reader.onerror = () => setError("Não foi possível carregar a imagem.");
      reader.readAsDataURL(file);
    },
    [onChange]
  );

  return { handleFile, error };
}
