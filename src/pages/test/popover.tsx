import { Button } from '@spark/button/react.tsx'
import { Popover } from '@spark/popover/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const trigger = <Button.Root variant="outline">Open popover</Button.Root>
const closeLabel = <Button.Root size="sm">Close</Button.Root>
const placements = ['bottom', 'top', 'right', 'left'] as const

export default function PopoverTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="closed">
              <Popover
                title="Notifications"
                description="You are all caught up."
                trigger={trigger}
                closeLabel={closeLabel}
                parts={{ trigger: { asChild: true }, closeTrigger: { asChild: true } }}
              />
            </Case>
            {placements.map((placement) => (
              <Case key={placement} name={`open-${placement}`} width="24rem" height="16rem">
                <div style={{ display: 'grid', placeItems: 'center', minBlockSize: '16rem' }}>
                  <Popover
                    title="Notifications"
                    description="You are all caught up."
                    trigger={trigger}
                    closeLabel={closeLabel}
                    parts={{
                      root: { defaultOpen: true, positioning: { placement, flip: false } },
                      trigger: { asChild: true },
                      closeTrigger: { asChild: true },
                    }}
                  />
                </div>
              </Case>
            ))}
            <Case name="open-title-only" width="16rem" height="10rem">
              <Popover
                title="Notifications"
                trigger={trigger}
                closeLabel={closeLabel}
                parts={{
                  root: { defaultOpen: true, positioning: { flip: false } },
                  trigger: { asChild: true },
                  closeTrigger: { asChild: true },
                }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
