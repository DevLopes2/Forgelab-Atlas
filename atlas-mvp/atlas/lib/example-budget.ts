import { Budget } from "./types";

function todayIso(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export function buildExampleBudget(): Budget {
  return {
    templateId: "classic",
    provider: {
      name: "João Pintor Profissional",
      phone: "(11) 98765-4321",
      email: "joao.pintor@email.com",
      address: "Rua das Palmeiras, 120 - São Paulo/SP",
      logo: null,
    },
    client: {
      name: "Maria Fernandes",
      phone: "(11) 91234-5678",
    },
    meta: {
      number: "0001",
      date: todayIso(),
      validUntil: todayIso(15),
    },
    items: [
      {
        id: crypto.randomUUID(),
        name: "Pintura de sala e corredor",
        description: "Preparação de superfície, aplicação de massa corrida e 2 demãos de tinta acrílica",
        quantity: 45,
        unitPrice: 38,
      },
      {
        id: crypto.randomUUID(),
        name: "Pintura de teto",
        description: "Lixamento, selador e 2 demãos de tinta látex PVA branco neve",
        quantity: 30,
        unitPrice: 25,
      },
      {
        id: crypto.randomUUID(),
        name: "Material (tintas e insumos)",
        description: "Tinta, massa, lixa, fita crepe e rolos",
        quantity: 1,
        unitPrice: 650,
      },
    ],
    extra: {
      deadline: "5 dias úteis após aprovação",
      paymentMethod: "50% de entrada + 50% na conclusão (Pix ou transferência)",
      notes: "Valores válidos para área liberada e sem necessidade de reparo estrutural.",
    },
  };
}
