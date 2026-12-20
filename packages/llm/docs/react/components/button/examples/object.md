# Button / object

Use the assembled component.

```tsx
import { Button } from '{{ui}}/button'

const actions = [
  { label: 'Save', variant: 'default', type: 'submit' },
  { label: 'Preview', variant: 'outline', type: 'button' },
  { label: 'Discard', variant: 'ghost', type: 'reset' },
] as const

export default function ButtonObject() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      {actions.map(({ label, ...button }) => (
        <Button
          key={label}
          parts={{ button: { ...button, size: 'sm', onClick: () => console.log(label) } }}
        >
          {label}
        </Button>
      ))}
    </div>
  )
}
```
