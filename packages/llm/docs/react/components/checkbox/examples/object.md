# Checkbox / object

Use the assembled component.

```tsx
import { Checkbox } from '{{ui}}/checkbox'

export default function CheckboxObject() {
  return (
    <Checkbox
      parts={{
        root: {
          name: 'updates',
          defaultChecked: 'indeterminate',
          onCheckedChange: ({ checked }) => console.log(checked),
        },
        label: { className: 'newsletter-label' },
      }}
    >
      Email me product updates
    </Checkbox>
  )
}
```
