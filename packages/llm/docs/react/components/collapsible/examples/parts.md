# Collapsible / parts

Customize individual parts.

```tsx
import { IconChevronDown } from '@tabler/icons-react'
import { Collapsible } from '{{ui}}/collapsible'

export default function CollapsibleParts() {
  return (
    <Collapsible.Root defaultOpen>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ margin: 0 }}>Release notes</h3>
        <Collapsible.Trigger data-combo="block square" aria-label="Toggle release notes">
          <Collapsible.Indicator aria-hidden="true">
            <IconChevronDown />
          </Collapsible.Indicator>
        </Collapsible.Trigger>
      </header>
      <Collapsible.Content>
        <ul>
          <li>New date picker presets</li>
          <li>Faster combobox filtering</li>
        </ul>
      </Collapsible.Content>
    </Collapsible.Root>
  )
}
```
