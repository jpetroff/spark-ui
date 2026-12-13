import { Checkbox } from '@/components/ui/checkbox'
import { Fieldset } from '@/components/ui/fieldset'

export default function FieldsetSlots() {
  return (
    <Fieldset
      legend={
        <>
          Notifications <small>(optional)</small>
        </>
      }
      helperText={
        <>
          Change these any time in <a href="#settings">settings</a>.
        </>
      }
    >
      <Checkbox label="Product updates" />
      <Checkbox label="Security alerts" parts={{ root: { defaultChecked: true } }} />
    </Fieldset>
  )
}
