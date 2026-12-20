# ToggleGroup / parts

Customize individual parts.

```tsx
import { IconBold, IconItalic, IconUnderline } from '@tabler/icons-react'
import { ToggleGroup } from '{{ui}}/toggle-group'

export default function ToggleGroupParts() {
  return (
    <ToggleGroup.Root multiple defaultValue={['bold']} aria-label="Text style">
      <ToggleGroup.Item value="bold" aria-label="Bold" data-combo="block square">
        <span data-slot="icon" aria-hidden="true">
          <IconBold />
        </span>
      </ToggleGroup.Item>
      <ToggleGroup.Item value="italic" aria-label="Italic" data-combo="block square">
        <span data-slot="icon" aria-hidden="true">
          <IconItalic />
        </span>
      </ToggleGroup.Item>
      <span role="separator" aria-orientation="vertical" />
      <ToggleGroup.Item value="underline" aria-label="Underline" data-combo="block square">
        <span data-slot="icon" aria-hidden="true">
          <IconUnderline />
        </span>
      </ToggleGroup.Item>
    </ToggleGroup.Root>
  )
}
```
