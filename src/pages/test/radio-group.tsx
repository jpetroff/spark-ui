import { RadioGroup } from '@spark/radio-group/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Fieldset } from '@spark/fieldset/react.tsx'

const items = [
  { value: 'starter', label: 'Starter' },
  { value: 'pro', label: 'Pro' },
  { value: 'enterprise', label: 'Enterprise', disabled: true },
]

export default function RadioGroupTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty">
              <Fieldset legend="Plan">
                <RadioGroup items={items} />
              </Fieldset>
            </Case>
            <Case name="selected">
              <Fieldset legend="Plan">
                <RadioGroup items={items} parts={{ root: { defaultValue: 'starter' } }} />
              </Fieldset>
            </Case>
            <Case name="horizontal">
              <Fieldset legend="Plan">
                <RadioGroup
                  items={items}
                  parts={{ root: { defaultValue: 'pro', orientation: 'horizontal' } }}
                />
              </Fieldset>
            </Case>
            <Case name="invalid">
              <Fieldset legend="Plan">
                <RadioGroup items={items} parts={{ root: { invalid: true } }} />
              </Fieldset>
            </Case>
            <Case name="read-only">
              <Fieldset legend="Plan">
                <RadioGroup
                  items={items}
                  parts={{ root: { readOnly: true, defaultValue: 'pro' } }}
                />
              </Fieldset>
            </Case>
            <Case name="disabled">
              <Fieldset legend="Plan">
                <RadioGroup
                  items={items}
                  parts={{ root: { disabled: true, defaultValue: 'starter' } }}
                />
              </Fieldset>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
