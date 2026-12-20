# HoverCard / slots

Supply custom content.

```tsx
import { IconBrandGithub } from '@tabler/icons-react'
import { HoverCard } from '{{ui}}/hover-card'

export default function HoverCardSlots() {
  return (
    <HoverCard
      trigger={
        <>
          <IconBrandGithub aria-hidden="true" size="1em" /> spark-ui
        </>
      }
    >
      <strong>spark-ui</strong>
      <p>Components you own, for React and Svelte.</p>
      <small>★ 1.2k · MIT</small>
    </HoverCard>
  )
}
```
