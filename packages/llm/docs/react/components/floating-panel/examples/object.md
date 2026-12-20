# FloatingPanel / object

Use the assembled component.

```tsx
import { FloatingPanel } from '{{ui}}/floating-panel'

/** Text alone is a plain-text trigger: it carries no button look of its own. */
export default function FloatingPanelObject() {
  return (
    <FloatingPanel
      trigger="Show inspector"
      title="Inspector"
      children="Select a layer to inspect it."
      parts={{
        root: {
          defaultSize: { width: 280, height: 180 },
          minSize: { width: 200, height: 120 },
          onOpenChange: ({ open }) => console.log(open),
        },
        body: { className: 'inspector-body' },
      }}
    />
  )
}
```
