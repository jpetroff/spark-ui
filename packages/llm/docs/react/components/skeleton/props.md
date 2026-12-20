# Skeleton props

Check `SkeletonProps` in your installed `{{ui}}/skeleton` entry (index.tsx) for the complete local API.

- `count` — `number` — Number of placeholder rows. Show about as many as the real list fills, not more.
- `icon` — `boolean` — Give every row an icon placeholder, when the real rows have icons.
- `label` — `ReactNode` — Announced in place of the rows.

## Parts

- `parts.item` — Every row; `index` and `width` are set per row unless given here.
