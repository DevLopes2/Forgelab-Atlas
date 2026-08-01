import { ServiceItem } from "./types";

export function itemTotal(item: ServiceItem): number {
  const quantity = Number.isFinite(item.quantity) ? item.quantity : 0;
  const unitPrice = Number.isFinite(item.unitPrice) ? item.unitPrice : 0;
  return quantity * unitPrice;
}

export function subtotal(items: ServiceItem[]): number {
  return items.reduce((sum, item) => sum + itemTotal(item), 0);
}

/**
 * MVP has no discounts or taxes, so total mirrors subtotal today.
 * Kept as a separate function so pricing rules (discount, tax) can be
 * introduced later without touching every call site.
 */
export function total(items: ServiceItem[]): number {
  return subtotal(items);
}
