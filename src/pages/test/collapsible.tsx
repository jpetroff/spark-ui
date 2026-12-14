import { Collapsible } from '@spark/collapsible/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const content = 'Retry failed jobs automatically and keep logs for 30 days.'
const width = '20rem'

export default function CollapsibleTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="closed" width={width}>
              <Collapsible trigger="Advanced options">{content}</Collapsible>
            </Case>
            <Case name="open" width={width}>
              <Collapsible trigger="Advanced options" parts={{ root: { defaultOpen: true } }}>
                {content}
              </Collapsible>
            </Case>
            <Case name="disabled" width={width}>
              <Collapsible trigger="Advanced options" parts={{ root: { disabled: true } }}>
                {content}
              </Collapsible>
            </Case>
            <Case name="custom-indicator" width={width}>
              <Collapsible
                trigger="Advanced options"
                indicator={icons.plus}
                parts={{ root: { defaultOpen: true } }}
              >
                {content}
              </Collapsible>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
