# Input / parts

Customize individual parts.

```tsx
import { IconSearch } from '@tabler/icons-react'
import { Field } from '{{ui}}/field'
import { Input } from '{{ui}}/input'

export default function InputParts() {
  return (
    <Field.Root>
      <Field.Label>Search</Field.Label>
      <Input.Control>
        <span data-slot="icon" aria-hidden="true">
          <IconSearch />
        </span>
        <Input.Native type="search" placeholder="Search projects" />
        <kbd>⌘K</kbd>
      </Input.Control>
    </Field.Root>
  )
}
```
