import { IconFileText } from '@tabler/icons-react'
import { Editable } from '@/components/ui/editable'

export default function EditableSlots() {
  return (
    <Editable
      label={
        <>
          <IconFileText aria-hidden="true" size="1em" /> Document title
        </>
      }
      parts={{ root: { defaultValue: 'Quarterly report' } }}
    />
  )
}
