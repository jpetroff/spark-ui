import { Button } from '@spark/button/react.tsx'
import { FloatingPanel } from '@spark/floating-panel/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const body = 'Drag the header to move this panel. Resize it from the bottom-right corner.'

/** Closed panels at every density, then open panels at fixed spots over the page. */
export default function FloatingPanelTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="closed">
              <FloatingPanel
                title="Project notes"
                trigger={<Button variant="outline">Open notes</Button>}
              >
                {body}
              </FloatingPanel>
            </Case>
            <Case name="text-trigger">
              <FloatingPanel title="Project notes" trigger="Open notes">
                {body}
              </FloatingPanel>
            </Case>
          </>
        )}
      </Densities>
      <Case name="open">
        <FloatingPanel
          title="Project notes"
          trigger={<Button variant="outline">Open notes</Button>}
          parts={{ root: { defaultOpen: true, defaultPosition: { x: 320, y: 32 } } }}
        >
          {body}
        </FloatingPanel>
      </Case>
      <Case name="open-sized">
        <FloatingPanel
          title="Inspector"
          trigger={<Button variant="outline">Open inspector</Button>}
          parts={{
            root: {
              defaultOpen: true,
              defaultSize: { width: 360, height: 240 },
              defaultPosition: { x: 720, y: 32 },
            },
          }}
        >
          {body}
        </FloatingPanel>
      </Case>
    </TestPage>
  )
}
