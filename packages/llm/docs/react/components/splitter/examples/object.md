# Splitter / object

Use the assembled component.

```tsx
import { Splitter } from '{{ui}}/splitter'

export default function SplitterObject() {
  return (
    <Splitter
      resizeLabel="Resize preview"
      panels={[
        { id: 'code', content: 'Code', size: 50, minSize: 25 },
        { id: 'preview', content: 'Preview', size: 50, minSize: 25 },
      ]}
      parts={{
        root: {
          orientation: 'vertical',
          style: { blockSize: '14rem' },
          onResizeEnd: ({ size }) => console.log(size),
        },
        panel: { className: 'pane' },
      }}
    />
  )
}
```
