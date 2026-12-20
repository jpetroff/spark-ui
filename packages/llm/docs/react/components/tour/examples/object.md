# Tour / object

Use the assembled component.

```tsx
import { Button } from '{{ui}}/button'
import { Tour, useTour } from '{{ui}}/tour'

export default function TourObject() {
  const tour = useTour({
    steps: [
      {
        id: 'a',
        type: 'dialog',
        title: 'Step one',
        description: 'Plain data drives the tour.',
        actions: [{ label: 'Next', action: 'next' }],
      },
      {
        id: 'b',
        type: 'dialog',
        title: 'Step two',
        description: 'Steps are just objects.',
        actions: [{ label: 'Finish', action: 'dismiss' }],
      },
    ],
    onStatusChange: ({ status }) => console.log(status),
  })
  return (
    <>
      <Button parts={{ button: { onClick: () => tour.start() } }}>Start</Button>
      <Tour
        tour={tour}
        closeLabel="Skip tour"
        parts={{
          content: { className: 'onboarding-card' },
          progressText: { className: 'onboarding-progress' },
        }}
      />
    </>
  )
}
```
