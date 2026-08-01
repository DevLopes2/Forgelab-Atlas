export type TemplateId = "classic" | "modern";

export interface Provider {
  name: string;
  phone: string;
  email: string;
  address: string;
  /** base64 data URL, kept only in memory (no upload/storage) */
  logo: string | null;
}

export interface Client {
  name: string;
  phone: string;
}

export interface BudgetMeta {
  number: string;
  date: string; // ISO yyyy-mm-dd
  validUntil: string; // ISO yyyy-mm-dd
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface ExtraInfo {
  deadline: string;
  paymentMethod: string;
  notes: string;
}

export interface Budget {
  templateId: TemplateId;
  provider: Provider;
  client: Client;
  meta: BudgetMeta;
  items: ServiceItem[];
  extra: ExtraInfo;
}
