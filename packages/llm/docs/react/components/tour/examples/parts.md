# Tour / parts

Customize individual parts.

```tsx
import { IconX } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { Tour, useTour } from '{{ui}}/tour'

export default function TourParts() {
  const tour = useTour({
    steps: [
      {
        id: 'welcome',
        type: 'dialog',
        title: 'Welcome',
        description: 'Two quick tips.',
        actions: [{ label: 'Next', action: 'next' }],
      },
      {
        id: 'search',
        type: 'tooltip',
        title: 'Search',
        description: 'Find anything with ⌘K.',
        target: () => document.querySelector<HTMLElement>('#tour-parts-search'),
        actions: [{ label: 'Done', action: 'dismiss' }],
      },
    ],
  })
  return (
    <>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Button parts={{ button: { onClick: () => tour.start() } }}>Start tour</Button>
        <Button parts={{ button: { id: 'tour-parts-search', variant: 'outline' } }}>Search</Button>
      </div>
      <Tour.Root tour={tour}>
        <Tour.Backdrop />
        <Tour.Spotlight />
        <Tour.Positioner>
          <Tour.Content>
            <Tour.Arrow>
              <Tour.ArrowTip />
            </Tour.Arrow>
            <header style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Tour.ProgressText />
              <Tour.CloseTrigger aria-label="Close tour">
                <IconX />
              </Tour.CloseTrigger>
            </header>
            <Tour.Title />
            <Tour.Description />
            <Tour.Control>
              <Tour.Actions>
                {(actions) =>
                  actions.map((action) => <Tour.ActionTrigger key={action.label} action={action} />)
                }
              </Tour.Actions>
            </Tour.Control>
          </Tour.Content>
        </Tour.Positioner>
      </Tour.Root>
    </>
  )
}
```
