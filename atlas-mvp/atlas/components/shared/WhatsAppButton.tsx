"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  clientPhone?: string;
  disabled?: boolean;
}

export function WhatsAppButton({ clientPhone, disabled }: WhatsAppButtonProps) {
  return (
    <Button
      type="button"
      variant="outline"
      disabled={disabled}
      onClick={() => window.open(buildWhatsAppLink(clientPhone), "_blank", "noopener,noreferrer")}
    >
      <MessageCircle size={16} />
      Enviar pelo WhatsApp
    </Button>
  );
}
