# Accordion props

Check `AccordionProps` in your installed `{{ui}}/accordion` entry (index.tsx) for the complete local API.

- `items` (required) — `{ value: string label: string content: ReactNode disabled?: boolean icon?: ReactNode }[]` — Unique values, trigger labels and panel content. `icon` renders in the shared icon slot.
- `indicator` — `ReactNode` — Open/closed marker beside each trigger label. Defaults to the Tabler `chevron-down` icon.

## Parts

- `parts.root` — Value/defaultValue, multiple, collapsible, onValueChange and orientation.
- `parts.item` — Props shared by items; value and disabled come from items.
- `parts.itemTrigger` — Heading button props.
- `parts.itemIndicator` — Open-state marker props.
- `parts.itemContent` — Collapsible panel props.
