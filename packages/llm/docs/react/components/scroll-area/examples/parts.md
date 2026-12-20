# ScrollArea / parts

Customize individual parts.

```tsx
import { ScrollArea } from '{{ui}}/scroll-area'

const tags = Array.from({ length: 30 }, (_, index) => `v1.${index}.0`)

export default function ScrollAreaParts() {
  return (
    <ScrollArea.Root style={{ blockSize: '10rem' }}>
      <ScrollArea.Viewport tabIndex={0} aria-label="Releases">
        <ScrollArea.Content>
          <ul>
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      {/* Vertical scrollbar only. */}
      <ScrollArea.Scrollbar orientation="vertical">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  )
}
```
