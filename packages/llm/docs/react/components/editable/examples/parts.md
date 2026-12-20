# Editable / parts

Customize individual parts.

```tsx
import { IconCheck, IconPencil, IconX } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { Editable } from '{{ui}}/editable'
import { Field } from '{{ui}}/field'

export default function EditableParts() {
  return (
    <Field.Root>
      <Field.Label>Document title</Field.Label>
      <Editable.Root defaultValue="Quarterly report" activationMode="dblclick">
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Editable.Area>
            <Editable.Input />
            <Editable.Preview />
          </Editable.Area>
          <Editable.Control>
            <Editable.Context>
              {({ editing }) =>
                editing ? (
                  <>
                    <Editable.SubmitTrigger asChild>
                      <Button variant="ghost" icon={<IconCheck />} aria-label="Save" />
                    </Editable.SubmitTrigger>
                    <Editable.CancelTrigger asChild>
                      <Button variant="ghost" icon={<IconX />} aria-label="Cancel" />
                    </Editable.CancelTrigger>
                  </>
                ) : (
                  <Editable.EditTrigger asChild>
                    <Button variant="ghost" icon={<IconPencil />} aria-label="Rename" />
                  </Editable.EditTrigger>
                )
              }
            </Editable.Context>
          </Editable.Control>
        </div>
        <small>Double-click the title to rename it.</small>
      </Editable.Root>
    </Field.Root>
  )
}
```
