import { Field } from '@/components/ui/field'

export default function FieldParts() {
  return (
    <Field.Root required>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Field.Label>
          Bio <Field.RequiredIndicator />
        </Field.Label>
        <small>Markdown supported</small>
      </div>
      <Field.Control>
        <Field.Textarea rows={3} placeholder="Tell us about yourself" />
      </Field.Control>
      <Field.HelperText>Shown on your public profile.</Field.HelperText>
      <Field.ErrorText>A bio is required.</Field.ErrorText>
    </Field.Root>
  )
}
