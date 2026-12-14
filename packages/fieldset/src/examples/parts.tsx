import { Field } from '@/components/ui/field'
import { Fieldset } from '@/components/ui/fieldset'
import { Input } from '@/components/ui/input'

export default function FieldsetParts() {
  return (
    <Fieldset.Root>
      <Fieldset.Legend>Shipping address</Fieldset.Legend>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.75rem' }}>
        <Field label="Street">
          <Input />
        </Field>
        <Field label="ZIP">
          <Input />
        </Field>
      </div>
      <Fieldset.HelperText>We only ship within the EU.</Fieldset.HelperText>
    </Fieldset.Root>
  )
}
