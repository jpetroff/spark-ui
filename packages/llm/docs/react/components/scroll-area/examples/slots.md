# ScrollArea / slots

Supply custom content.

```tsx
import { ScrollArea } from '{{ui}}/scroll-area'

export default function ScrollAreaSlots() {
  return (
    <ScrollArea
      parts={{ root: { style: { blockSize: '10rem' } }, viewport: { 'aria-label': 'Terms' } }}
    >
      <h4>Terms of service</h4>
      {Array.from({ length: 6 }, (_, index) => (
        <p key={index}>
          Section {index + 1}. Any React content goes in <code>children</code>.
        </p>
      ))}
    </ScrollArea>
  )
}
```
