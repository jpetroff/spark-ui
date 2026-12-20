# Drawer props

Check `DrawerProps` in your installed `{{ui}}/drawer` entry (index.tsx) for the complete local API.

- `title` (required) — `ReactNode` — Required accessible title.
- `description` — `ReactNode` — Optional accessible description.
- `trigger` — `ReactNode` — Trigger content.
- `children` — `ReactNode` — Body content after the description.
- `closeLabel` — `string` — Accessible name of the close button.
- `closeIcon` — `ReactNode` — Close button icon. Defaults to the Tabler `x` icon.
- `showGrabber` — `boolean` — Renders the drag handle at the leading edge.

## Parts

- `parts.root` — open/defaultOpen, onOpenChange, swipeDirection, snapPoints, modal and closeOnInteractOutside.
- `parts.trigger` — Trigger props.
- `parts.backdrop` — Scrim props.
- `parts.positioner` — Fixed positioning wrapper; preserve functional layout rules.
- `parts.content` — Panel props.
- `parts.grabber` — Drag handle props.
- `parts.title` — Title props.
- `parts.description` — Description props.
- `parts.closeTrigger` — Close button props.
