import { Field } from '@/components/ui/field'
import { Textarea } from '@/components/ui/input'

export default function FieldParts() {
  return (
    <Field.Root required>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Field.Label>
          Bio <Field.RequiredIndicator />
        </Field.Label>
        <small>Markdown supported</small>
      </div>
      <Textarea rows={3} placeholder="Tell us about yourself" />
      <Field.HelperText>Shown on your public profile.</Field.HelperText>
      <Field.ErrorText>A bio is required.</Field.ErrorText>
    </Field.Root>
  )
}
