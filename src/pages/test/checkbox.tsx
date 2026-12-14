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
                <Checkbox parts={{ root: { defaultChecked: checked } }}>Accept terms</Checkbox>
              </Case>
            ))}
            {states.map(([state, checked]) => (
              <Case key={`${state}-disabled`} name={`${state}-disabled`}>
                <Checkbox parts={{ root: { defaultChecked: checked, disabled: true } }}>
                  Accept terms
                </Checkbox>
              </Case>
            ))}
            {states.map(([state, checked]) => (
              <Case key={`${state}-read-only`} name={`${state}-read-only`}>
                <Checkbox parts={{ root: { defaultChecked: checked, readOnly: true } }}>
                  Accept terms
                </Checkbox>
              </Case>
            ))}
            {states.map(([state, checked]) => (
              <Case key={`${state}-invalid`} name={`${state}-invalid`}>
                <Checkbox parts={{ root: { defaultChecked: checked, invalid: true } }}>
                  Accept terms
                </Checkbox>
              </Case>
            ))}
            <Case name="required">
              <Checkbox parts={{ root: { required: true } }}>Accept terms</Checkbox>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
