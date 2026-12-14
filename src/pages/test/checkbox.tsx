import { Checkbox } from '@spark/checkbox/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const states = [
  ['unchecked', false],
  ['checked', true],
  ['indeterminate', 'indeterminate'],
] as const

export default function CheckboxTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            {states.map(([state, checked]) => (
              <Case key={state} name={state}>
                <Checkbox label="Accept terms" parts={{ root: { defaultChecked: checked } }} />
              </Case>
            ))}
            {states.map(([state, checked]) => (
              <Case key={`${state}-disabled`} name={`${state}-disabled`}>
                <Checkbox
                  label="Accept terms"
                  parts={{ root: { defaultChecked: checked, disabled: true } }}
                />
              </Case>
            ))}
            {states.map(([state, checked]) => (
              <Case key={`${state}-read-only`} name={`${state}-read-only`}>
                <Checkbox
                  label="Accept terms"
                  parts={{ root: { defaultChecked: checked, readOnly: true } }}
                />
              </Case>
            ))}
            {states.map(([state, checked]) => (
              <Case key={`${state}-invalid`} name={`${state}-invalid`}>
                <Checkbox
                  label="Accept terms"
                  parts={{ root: { defaultChecked: checked, invalid: true } }}
                />
              </Case>
            ))}
            <Case name="required">
              <Checkbox label="Accept terms" parts={{ root: { required: true } }} />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
