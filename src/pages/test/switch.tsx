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
                <Switch parts={{ root: { defaultChecked: checked } }}>Email notifications</Switch>
              </Case>
              <Case name={`${state}-invalid`}>
                <Switch parts={{ root: { defaultChecked: checked, invalid: true } }}>
                  Email notifications
                </Switch>
              </Case>
              <Case name={`${state}-read-only`}>
                <Switch parts={{ root: { defaultChecked: checked, readOnly: true } }}>
                  Email notifications
                </Switch>
              </Case>
              <Case name={`${state}-disabled`}>
                <Switch parts={{ root: { defaultChecked: checked, disabled: true } }}>
                  Email notifications
                </Switch>
              </Case>
            </div>
          ))
        }
      </Densities>
    </TestPage>
  )
}
