# Steps / slots

Supply custom content.

```tsx
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { Field } from '{{ui}}/field'
import { Steps } from '{{ui}}/steps'
import { Input } from '{{ui}}/input'

export default function StepsSlots() {
  return (
    <Steps
      items={[
        {
          title: 'Account',
          content: (
            <Field label="Email">
              <Input type="email" />
            </Field>
          ),
        },
        {
          title: 'Profile',
          description: 'Optional',
          content: (
            <Field label="Display name">
              <Input />
            </Field>
          ),
        },
      ]}
      completed={
        <p>
          All set! <a href="#dashboard">Go to your dashboard</a>
        </p>
      }
      prevLabel={
        <>
          <IconArrowLeft aria-hidden="true" size="1em" /> Back
        </>
      }
      nextLabel={
        <>
          Next <IconArrowRight aria-hidden="true" size="1em" />
        </>
      }
    />
  )
}
```
