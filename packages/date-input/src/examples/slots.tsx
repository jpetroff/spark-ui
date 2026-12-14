import { DateInput } from '@/components/ui/date-input'
import { Field } from '@/components/ui/field'

export default function DateInputSlots() {
  return (
    <Field
      label={
        <>
          Start date <abbr title="required">*</abbr>
        </>
      }
    >
      <DateInput />
    </Field>
  )
}
