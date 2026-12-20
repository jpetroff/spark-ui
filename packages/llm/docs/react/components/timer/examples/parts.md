# Timer / parts

Customize individual parts.

```tsx
import { IconPlayerPause, IconPlayerPlay, IconRotate } from '@tabler/icons-react'
import { Timer } from '{{ui}}/timer'

export default function TimerParts() {
  return (
    <Timer.Root countdown startMs={25 * 60 * 1000}>
      <h4>Focus session</h4>
      <Timer.Area role="timer" aria-label="Focus time left">
        <Timer.Item type="minutes" />
        <Timer.Separator>:</Timer.Separator>
        <Timer.Item type="seconds" />
      </Timer.Area>
      <Timer.Control>
        <Timer.ActionTrigger action="start" aria-label="Start">
          <IconPlayerPlay />
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="pause" aria-label="Pause">
          <IconPlayerPause />
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="reset" aria-label="Reset">
          <IconRotate />
        </Timer.ActionTrigger>
      </Timer.Control>
    </Timer.Root>
  )
}
```
