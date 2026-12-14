import { RadioGroup } from '@spark/radio-group/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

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
              <RadioGroup label="Plan" items={items} />
            </Case>
            <Case name="selected">
              <RadioGroup
                label="Plan"
                items={items}
                parts={{ root: { defaultValue: 'starter' } }}
              />
            </Case>
            <Case name="horizontal">
              <RadioGroup
                label="Plan"
                items={items}
                parts={{ root: { defaultValue: 'pro', orientation: 'horizontal' } }}
              />
            </Case>
            <Case name="invalid">
              <RadioGroup label="Plan" items={items} parts={{ root: { invalid: true } }} />
            </Case>
            <Case name="read-only">
              <RadioGroup
                label="Plan"
                items={items}
                parts={{ root: { readOnly: true, defaultValue: 'pro' } }}
              />
            </Case>
            <Case name="disabled">
              <RadioGroup
                label="Plan"
                items={items}
                parts={{ root: { disabled: true, defaultValue: 'starter' } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
