# Steps props

Check `StepsProps` in your installed `{{ui}}/steps` entry (index.tsx) for the complete local API.

- `items` (required) — `{ title: string; description?: string; content: ReactNode }[]` — Steps in order: trigger title, optional description and panel content.
- `completed` — `ReactNode` — Shown after the last step is completed.
- `prevLabel` — `ReactNode` — Label of the Back Button (variant="outline").
- `nextLabel` — `ReactNode` — Label of the Next Button (variant="default").

## Parts

- `parts.root` — step/defaultStep, onStepChange, onStepComplete, linear and orientation. The count comes from items.
- `parts.list` — Step list props.
- `parts.item` — Props shared by list items.
- `parts.trigger` — Props shared by step buttons.
- `parts.indicator` — Props shared by the numbered markers.
- `parts.separator` — Props shared by connectors between steps.
- `parts.content` — Props shared by step panels.
- `parts.completedContent` — Completion panel props.
- `parts.prevTrigger` — Back trigger props, merged into its Button.
- `parts.nextTrigger` — Next trigger props, merged into its Button.
