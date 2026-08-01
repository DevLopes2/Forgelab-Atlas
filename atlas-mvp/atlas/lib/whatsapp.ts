export function buildWhatsAppLink(clientPhone?: string, message?: string): string {
  const text = encodeURIComponent(
    message ??
      "Olá, tudo bem? Preparei seu orçamento conforme conversamos. Segue a proposta para avaliação. Qualquer dúvida estou à disposição."
  );

  const digits = clientPhone?.replace(/\D/g, "");
  const base = digits ? `https://wa.me/${digits}` : "https://wa.me/";

  return `${base}?text=${text}`;
}
