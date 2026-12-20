# Carousel props

Check `CarouselProps` in your installed `{{ui}}/carousel` entry (index.tsx) for the complete local API.

- `slides` (required) — `ReactNode[]` — Slide content in order. Give each slide its own accessible content, such as an image alt.
- `prevLabel` — `string` — Accessible name of the previous button.
- `nextLabel` — `string` — Accessible name of the next button.
- `prevIcon` — `ReactNode` — Previous button icon. Defaults to the Tabler `chevron-left` icon.
- `nextIcon` — `ReactNode` — Next button icon. Defaults to the Tabler `chevron-right` icon.

## Parts

- `parts.root` — page/defaultPage, onPageChange, slidesPerPage, spacing, loop, autoplay and orientation.
- `parts.control` — Row with the buttons and slides.
- `parts.itemGroup` — Scrolling track props.
- `parts.item` — Props shared by slides.
- `parts.prevTrigger` — Previous trigger props, merged into its icon-only Button (variant="outline").
- `parts.nextTrigger` — Next trigger props, merged into its icon-only Button (variant="outline").
- `parts.indicatorGroup` — Page dot row props.
- `parts.indicator` — Props shared by page dots.
