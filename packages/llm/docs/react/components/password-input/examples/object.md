# PasswordInput / object

Use the assembled component.

```tsx
import { PasswordInput } from '{{ui}}/password-input'
import { Field } from '{{ui}}/field'

export default function PasswordInputObject() {
  return (
    <Field label="Current password">
      <PasswordInput
        showLabel="Reveal password"
        parts={{
          root: {
            autoComplete: 'current-password',
            onVisibilityChange: ({ visible }) => console.log(visible),
          },
          input: { name: 'current', required: true, minLength: 8 },
        }}
      />
    </Field>
  )
}
```
