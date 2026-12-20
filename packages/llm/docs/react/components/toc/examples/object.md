# Toc / object

Use the assembled component.

```tsx
import { Toc } from '{{ui}}/toc'

export default function TocObject() {
  return (
    <Toc
      title="Chapters"
      items={[
        { value: 'chapter-1', label: 'Getting started', depth: 2 },
        { value: 'chapter-2', label: 'Theming', depth: 2 },
        { value: 'chapter-2-1', label: 'Tokens', depth: 3 },
      ]}
      parts={{
        root: { onActiveChange: ({ activeItems }) => console.log(activeItems) },
        link: { className: 'chapter-link' },
      }}
    />
  )
}
```
