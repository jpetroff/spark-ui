# RadioGroup / parts

Customize individual parts.

```tsx
import { RadioGroup } from '{{ui}}/radio-group'
import { Fieldset } from '{{ui}}/fieldset'

const plans = [
  { value: 'monthly', label: 'Monthly', price: '€12 / month' },
  { value: 'yearly', label: 'Yearly', price: '€120 / year', badge: 'Save 17%' },
]

export default function RadioGroupParts() {
  return (
    <Fieldset.Root>
      <Fieldset.Legend>Billing cycle</Fieldset.Legend>
      <RadioGroup.Root defaultValue="yearly" name="billing">
        {plans.map((plan) => (
          <RadioGroup.Item key={plan.value} value={plan.value}>
            <RadioGroup.ItemControl />
            <RadioGroup.ItemText>
              {plan.label} <small>{plan.price}</small>
            </RadioGroup.ItemText>
            {plan.badge && <mark>{plan.badge}</mark>}
            <RadioGroup.ItemHiddenInput />
          </RadioGroup.Item>
        ))}
      </RadioGroup.Root>
    </Fieldset.Root>
  )
}
```
