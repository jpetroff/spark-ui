import { IconFileText } from '@tabler/icons-react'
import { Editable } from '@/components/ui/editable'
import { Field } from '@/components/ui/field'

export default function EditableSlots() {
  return (
    <Field
      label={
        <>
          <IconFileText aria-hidden="true" size="1em" /> Document title
        </>
      }
    >
      <Editable parts={{ root: { defaultValue: 'Quarterly report' } }} />
    </Field>
  )
}
