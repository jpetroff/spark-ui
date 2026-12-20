# Pagination props

Check `PaginationProps` in your installed `{{ui}}/pagination` entry (index.tsx) for the complete local API.

- `label` — `string` — Accessible name of the navigation landmark.
- `prevLabel` — `string` — Accessible name of the previous-page button.
- `nextLabel` — `string` — Accessible name of the next-page button.
- `prevIcon` — `ReactNode` — Previous-page icon. Defaults to the Tabler `chevron-left` icon.
- `nextIcon` — `ReactNode` — Next-page icon. Defaults to the Tabler `chevron-right` icon.
- `ellipsisIcon` — `ReactNode` — Gap marker between page ranges. Defaults to the Tabler `dots` icon.

## Parts

- `parts.root` — count, pageSize, page/defaultPage, siblingCount, boundaryCount and onPageChange.
- `parts.prevTrigger` — Previous-page trigger props, merged into its icon-only Button (variant="ghost").
- `parts.item` — Props shared by page items, merged into their Buttons (variant="ghost").
- `parts.ellipsis` — Props shared by gaps.
- `parts.nextTrigger` — Next-page trigger props, merged into its icon-only Button (variant="ghost").
