import { Tooltip } from '@spark/tooltip/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const placements = ['top', 'right', 'bottom', 'left'] as const

export default function TooltipTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="closed">
              <Tooltip content="Copy to clipboard">Copy</Tooltip>
            </Case>
            {placements.map((placement) => (
              <Case key={placement} name={`open-${placement}`} width="16rem" height="8rem">
                <div style={{ display: 'grid', placeItems: 'center', minBlockSize: '8rem' }}>
                  <Tooltip
                    content="Copy to clipboard"
                    parts={{ root: { defaultOpen: true, positioning: { placement, flip: false } } }}
                  >
                    Copy
                  </Tooltip>
                </div>
              </Case>
            ))}
            <Case name="open-no-arrow" width="16rem" height="8rem">
              <div style={{ display: 'grid', placeItems: 'center', minBlockSize: '8rem' }}>
                <Tooltip
                  content="Copy to clipboard"
                  showArrow={false}
                  parts={{ root: { defaultOpen: true, positioning: { flip: false } } }}
                >
                  Copy
                </Tooltip>
              </div>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
