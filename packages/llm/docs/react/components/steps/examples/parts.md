# Steps / parts

Customize individual parts.

```tsx
import { IconCheck } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { Steps } from '{{ui}}/steps'

const steps = ['Cart', 'Shipping', 'Payment']

export default function StepsParts() {
  return (
    <Steps.Root count={steps.length} defaultStep={1}>
      <Steps.List>
        {steps.map((title, index) => (
          <Steps.Item key={title} index={index}>
            <Steps.Trigger>
              <Steps.Indicator>
                <Steps.ItemContext>
                  {({ completed }) => (completed ? <IconCheck aria-label="Done" /> : index + 1)}
                </Steps.ItemContext>
              </Steps.Indicator>
              {title}
            </Steps.Trigger>
            {index < steps.length - 1 && <Steps.Separator />}
          </Steps.Item>
        ))}
      </Steps.List>
      {steps.map((title, index) => (
        <Steps.Content key={title} index={index}>
          <h4>{title}</h4>
        </Steps.Content>
      ))}
      <Steps.CompletedContent>Order placed 🎉</Steps.CompletedContent>
      <footer style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Steps.PrevTrigger asChild>
          <Button variant="ghost">Back</Button>
        </Steps.PrevTrigger>
        <Steps.NextTrigger asChild>
          <Button>Continue</Button>
        </Steps.NextTrigger>
      </footer>
    </Steps.Root>
  )
}
```
