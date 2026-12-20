# Checkbox / parts

Customize individual parts.

```tsx
import { IconCheck, IconMinus } from '@tabler/icons-react'
import { Checkbox } from '{{ui}}/checkbox'

export default function CheckboxParts() {
  return (
    <Checkbox.Root defaultChecked name="terms" value="accepted">
      <span data-slot="checkmark">
        <Checkbox.Control>
          <Checkbox.Indicator aria-hidden="true">
            <IconCheck />
          </Checkbox.Indicator>
          <Checkbox.Indicator aria-hidden="true" indeterminate>
            <IconMinus />
          </Checkbox.Indicator>
        </Checkbox.Control>
      </span>
      <span>
        <Checkbox.Label>I accept the terms</Checkbox.Label>
        <br />
        <small>You can withdraw consent at any time.</small>
      </span>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  )
}
```
