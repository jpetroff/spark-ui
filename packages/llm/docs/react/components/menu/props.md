# Menu props

Check `MenuProps` in your installed `{{ui}}/menu` entry (index.tsx) for the complete local API.

- `trigger` (required) — `ReactNode` — What opens the menu. An element, such as `<Button>` or your own component, renders as the trigger itself and keeps all of its own look; it receives the trigger's props and ref, so it must spread props onto one focusable element. Text renders as plain text in a native button. Put Menu.Indicator inside your element for a caret that follows the open state.
- `items` (required) — `MenuItemData[]` — Action values are reported through parts.root.onSelect. Each item is a `data-combo` row: a leading slot (checkbox mark and icon), a mid slot (label and description) and a trailing slot (shortcut, end icon and actions). Give an item `checked` to make it a checkbox item; changes are reported through `onCheckedChange`. Give adjacent items the same `group` string to share a header. A divider separates groups. Set `dividerBefore: true` to separate individual rows.
- `onCheckedChange` — `(value: string, checked: boolean) => void` — Called when a checkbox item (one with `checked`) is toggled.
- `onAction` — `(itemValue: string, actionValue: string) => void` — Called when a row action runs, by pointer or by its `key` on the highlighted row. The row itself is not selected and the menu stays open.

## Parts

- `parts.root` — Open/defaultOpen, onSelect, positioning and dismissal options.
- `parts.trigger` — Trigger props, merged into the element given as `trigger`.
- `parts.positioner` — Positioning wrapper props.
- `parts.content` — Menu surface props.
- `parts.item` — Props shared by actions; values and disabled states come from items.
- `parts.checkboxItem` — Props shared by checkbox items; checked state comes from items.
- `parts.leading` — Leading slot of every row, around the checkbox mark and icon.
- `parts.mid` — Text slot of every row, around Menu.ItemText and the description.
- `parts.trailing` — Trailing slot of every row, around the shortcut, end icon and actions.
- `parts.itemText` — Action text props.
