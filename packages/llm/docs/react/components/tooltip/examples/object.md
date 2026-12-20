# Tooltip / object

Use the assembled component.

```tsx
import { Tooltip } from '{{ui}}/tooltip'

/** Text alone is a plain-text trigger: it carries no button look of its own. */
export default function TooltipObject() {
  return (
    <Tooltip
      content="Last synced 2 minutes ago"
      children="Synced"
      showArrow={false}
      parts={{
        root: { openDelay: 0, positioning: { placement: 'bottom' } },
        content: { className: 'sync-tooltip' },
      }}
    />
  )
}
```
