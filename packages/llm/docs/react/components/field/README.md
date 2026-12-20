# Field

Associate a label, helper text and error with a control. Set parts.root.invalid when displaying a validation error.

```tsx
import { Field } from '{{ui}}/field'
import { Input } from '{{ui}}/input'

;<Field label="Email">
  <Input type="email" name="email" />
</Field>
```

The label, hint and error share the control’s field context.

Registry item: `field-react`. See `guide installation` if missing.
