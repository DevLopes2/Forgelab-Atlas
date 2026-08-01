export function isBudgetReadyForExport(hasProviderName: boolean, hasAtLeastOneItem: boolean): boolean {
  return hasProviderName && hasAtLeastOneItem;
}
