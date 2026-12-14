import { IconCheck, IconPencil, IconX } from '@tabler/icons-react'
import { Editable } from '@/components/ui/editable'
import { Field } from '@/components/ui/field'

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
                    <Editable.SubmitTrigger aria-label="Save">
                      <IconCheck />
                    </Editable.SubmitTrigger>
                    <Editable.CancelTrigger aria-label="Cancel">
                      <IconX />
                    </Editable.CancelTrigger>
                  </>
                ) : (
                  <Editable.EditTrigger aria-label="Rename">
                    <IconPencil />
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
