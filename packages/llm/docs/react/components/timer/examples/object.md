# Timer / object

Use the assembled component.

```tsx
import { Timer } from '{{ui}}/timer'

export default function TimerObject() {
  return (
    <Timer
      label="Quiz time left"
      units={['minutes', 'seconds']}
      actions={[
        { action: 'start', label: 'Begin' },
        { action: 'pause', label: 'Hold' },
      ]}
      parts={{
        root: { countdown: true, startMs: 90_000, onComplete: () => console.log('Time is up') },
        item: { className: 'quiz-digit' },
      }}
    />
  )
}
```
