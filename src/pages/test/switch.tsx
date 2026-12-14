import { Switch } from '@spark/switch/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const states = [
  ['off', false],
  ['on', true],
] as const

export default function SwitchTest() {
  return (
    <TestPage>
      <Densities>
        {() =>
          states.map(([state, checked]) => (
            <div key={state} style={{ display: 'contents' }}>
              <Case name={state}>
                <Switch label="Email notifications" parts={{ root: { defaultChecked: checked } }} />
              </Case>
              <Case name={`${state}-invalid`}>
                <Switch
                  label="Email notifications"
                  parts={{ root: { defaultChecked: checked, invalid: true } }}
                />
              </Case>
              <Case name={`${state}-read-only`}>
                <Switch
                  label="Email notifications"
                  parts={{ root: { defaultChecked: checked, readOnly: true } }}
                />
              </Case>
              <Case name={`${state}-disabled`}>
                <Switch
                  label="Email notifications"
                  parts={{ root: { defaultChecked: checked, disabled: true } }}
                />
              </Case>
            </div>
          ))
        }
      </Densities>
    </TestPage>
  )
}
