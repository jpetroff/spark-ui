import { RadioGroup } from '@/components/ui/radio-group'

const plans = [
  { value: 'monthly', label: 'Monthly', price: '€12 / month' },
  { value: 'yearly', label: 'Yearly', price: '€120 / year', badge: 'Save 17%' },
]

export default function RadioGroupParts() {
  return (
    <RadioGroup.Root defaultValue="yearly" name="billing">
      <RadioGroup.Label>Billing cycle</RadioGroup.Label>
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
  )
}
