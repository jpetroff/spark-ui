import { HoverCard } from '@spark/hover-card/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const content = 'Components you own. Copy the source and make it yours.'
const placements = ['bottom', 'top', 'right', 'left'] as const

export default function HoverCardTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="closed">
              <HoverCard trigger="About Spark UI">{content}</HoverCard>
            </Case>
            {placements.map((placement) => (
              <Case key={placement} name={`open-${placement}`} width="20rem" height="12rem">
                <div style={{ display: 'grid', placeItems: 'center', minBlockSize: '12rem' }}>
                  <HoverCard
                    trigger="About Spark UI"
                    parts={{ root: { defaultOpen: true, positioning: { placement, flip: false } } }}
                  >
                    {content}
                  </HoverCard>
                </div>
              </Case>
            ))}
          </>
        )}
      </Densities>
    </TestPage>
  )
}
