import { DateInput } from '@/components/ui/date-input'

export default function DateInputSlots() {
  return (
    <DateInput
      label={
        <>
          Start date <abbr title="required">*</abbr>
        </>
      }
    />
  )
}
