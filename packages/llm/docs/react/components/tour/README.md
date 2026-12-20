# Tour

Guide users through a sequence of targets. Initialize the tour with stable step IDs and provide a skip action.

```tsx
import { Tour, useTour } from '{{ui}}/tour'

export function Intro() {
  const tour = useTour({
    steps: [
      {
        id: 'a',
        type: 'dialog',
        title: 'Welcome',
        description: 'Explore your workspace.',
        actions: [{ label: 'Done', action: 'dismiss' }],
      },
    ],
  })
  return (
    <>
      <button onClick={() => tour.start()}>Start</button>
      <Tour tour={tour} />
    </>
  )
}
```

The tour renders the active step, backdrop and controls.

Registry item: `tour-react`. See `guide installation` if missing.
