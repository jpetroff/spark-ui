# Fieldset / object

Use the assembled component.

```tsx
import { Fieldset } from '{{ui}}/fieldset'

export default function FieldsetObject() {
  return (
    <Fieldset
      legend="Plan"
      helperText="You can switch plans monthly."
      errorText="Choose a plan to continue."
      parts={{
        root: { invalid: true, disabled: false },
        legend: { className: 'plan-legend' },
      }}
    />
  )
}
```
