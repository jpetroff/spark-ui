# Steps / object

Use the assembled component.

```tsx
import { Steps } from '{{ui}}/steps'

export default function StepsObject() {
  return (
    <Steps
      items={[
        { title: 'Upload', content: 'Choose a CSV file.' },
        { title: 'Map columns', content: 'Match columns to fields.' },
        { title: 'Import', content: 'Review and confirm.' },
      ]}
      completed="Import finished."
      parts={{
        root: {
          orientation: 'vertical',
          linear: true,
          onStepChange: ({ step }) => console.log(step),
        },
        indicator: { className: 'step-number' },
      }}
    />
  )
}
```
