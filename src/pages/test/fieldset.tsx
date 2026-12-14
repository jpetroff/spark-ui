import { Checkbox } from '@spark/checkbox/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Fieldset } from '@spark/fieldset/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Input } from '@spark/input/react.tsx'

const width = '20rem'
const fields = (
  <>
    <Field label="Email">
      <Input />
    </Field>
    <Field label="Phone">
      <Input />
    </Field>
  </>
)

export default function FieldsetTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="default" width={width}>
              <Fieldset legend="Contact details" helperText="We only use these for order updates.">
                {fields}
              </Fieldset>
            </Case>
            <Case name="legend-only" width={width}>
              <Fieldset legend="Contact details">{fields}</Fieldset>
            </Case>
            <Case name="invalid" width={width}>
              <Fieldset
                legend="Contact details"
                helperText="We only use these for order updates."
                errorText="Add at least one way to reach you."
                parts={{ root: { invalid: true } }}
              >
                {fields}
              </Fieldset>
            </Case>
            <Case name="disabled" width={width}>
              <Fieldset
                legend="Contact details"
                helperText="We only use these for order updates."
                parts={{ root: { disabled: true } }}
              >
                {fields}
              </Fieldset>
            </Case>
            <Case name="checkboxes" width={width}>
              <Fieldset legend="Notifications">
                <Checkbox parts={{ root: { defaultChecked: true } }}>Order updates</Checkbox>
                <Checkbox>Product news</Checkbox>
              </Fieldset>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
