# Checkbox / slots

Supply custom content.

```tsx
import { IconCheck, IconMinus } from '@tabler/icons-react'
import { Checkbox } from '{{ui}}/checkbox'

export default function CheckboxSlots() {
  return (
    <Checkbox indicator={<IconCheck />} indeterminateIndicator={<IconMinus />}>
      {
        <>
          I agree to the <a href="#terms">terms of service</a>
        </>
      }
    </Checkbox>
  )
}
```
