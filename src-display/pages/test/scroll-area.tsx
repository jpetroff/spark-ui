import { ScrollArea } from '@spark/scroll-area/react.tsx'
import { ListItem } from '@spark/list-item/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const rows = Array.from({ length: 20 }, (_, index) => (
  <ListItem key={index} label={`Release ${index + 1}`} description="Improvements to components" />
))
const size = { width: 280, height: 200 }

export default function ScrollAreaTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="vertical">
              <ScrollArea parts={{ root: { style: size } }}>{rows}</ScrollArea>
            </Case>
            <Case name="horizontal">
              <ScrollArea parts={{ root: { style: { ...size, height: 120 } } }}>
                <div style={{ display: 'flex', inlineSize: 720 }}>{rows.slice(0, 8)}</div>
              </ScrollArea>
            </Case>
            <Case name="both-axes">
              <ScrollArea parts={{ root: { style: size } }}>
                <div style={{ inlineSize: 560 }}>{rows}</div>
              </ScrollArea>
            </Case>
            <Case name="no-overflow">
              <ScrollArea parts={{ root: { style: size } }}>{rows.slice(0, 2)}</ScrollArea>
            </Case>
            <Case name="padded">
              <ScrollArea parts={{ root: { style: size }, content: { style: { padding: 24 } } }}>
                {rows}
              </ScrollArea>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
