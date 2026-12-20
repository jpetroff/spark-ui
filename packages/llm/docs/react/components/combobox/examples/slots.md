# Combobox / slots

Supply custom content.

```tsx
import {
  IconBrandReact,
  IconBrandSvelte,
  IconCheck,
  IconSelector,
  IconX,
} from '@tabler/icons-react'
import { Combobox } from '{{ui}}/combobox'
import { Field } from '{{ui}}/field'

export default function ComboboxSlots() {
  return (
    <Field
      label={
        <>
          Framework <small>(required)</small>
        </>
      }
    >
      <Combobox
        items={[
          { value: 'react', label: 'React', icon: <IconBrandReact />, description: 'UI library' },
          { value: 'svelte', label: 'Svelte', icon: <IconBrandSvelte />, description: 'Compiler' },
        ]}
        emptyText={
          <>
            No match. <a href="#request">Request a framework</a>
          </>
        }
        clearIcon={<IconX />}
        indicator={<IconSelector />}
        itemIndicator={<IconCheck />}
      />
    </Field>
  )
}
```
