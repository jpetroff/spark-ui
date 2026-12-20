# HoverCard / parts

Customize individual parts.

```tsx
import { Avatar } from '{{ui}}/avatar'
import { HoverCard } from '{{ui}}/hover-card'

export default function HoverCardParts() {
  return (
    <p>
      Reviewed by{' '}
      <HoverCard.Root openDelay={200}>
        <HoverCard.Trigger asChild>
          <a href="#ada">@ada</a>
        </HoverCard.Trigger>
        <HoverCard.Positioner>
          <HoverCard.Content>
            <HoverCard.Arrow>
              <HoverCard.ArrowTip />
            </HoverCard.Arrow>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <Avatar name="Ada Lovelace" />
              <div>
                <strong>Ada Lovelace</strong>
                <p>Analytical engine enthusiast.</p>
              </div>
            </div>
          </HoverCard.Content>
        </HoverCard.Positioner>
      </HoverCard.Root>
    </p>
  )
}
```
