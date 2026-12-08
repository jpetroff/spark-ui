import type { Required } from "@spark/shared/common/zag/types/index.ts";
import type { IntlTranslations } from "./combobox.types.ts";

export const defaultTranslations: Required<IntlTranslations> = {
  triggerLabel: "Toggle suggestions",
  clearTriggerLabel: "Clear value",
  resultsCount: (count) => (count === 1 ? "1 result" : `${count} results`),
  noResults: "No results",
  loading: "Loading results",
  highlightedItem: ({ label, selected }) => (selected ? `${label}, selected` : label),
}
