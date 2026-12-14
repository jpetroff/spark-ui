import { Checkbox } from '@spark/checkbox/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Fieldset } from '@spark/fieldset/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const width = '20rem'
const fields = (
  <>
    <Field label="Email" />
    <Field label="Phone" />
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
                <Checkbox label="Order updates" parts={{ root: { defaultChecked: true } }} />
                <Checkbox label="Product news" />
              </Fieldset>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
