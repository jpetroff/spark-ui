import { Marquee } from '@spark/marquee/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const items = ['Accessible', 'Editable source', 'React and Svelte', 'Themeable', 'Ark UI behavior']
const width = '28rem'
const label = 'Spark highlights'

export default function MarqueeTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="default" width={width}>
              <Marquee items={items} parts={{ root: { autoFill: true, 'aria-label': label } }} />
            </Case>
            <Case name="reverse" width={width}>
              <Marquee
                items={items}
                parts={{ root: { autoFill: true, reverse: true, 'aria-label': label } }}
              />
            </Case>
            <Case name="pause-on-interaction" width={width}>
              <Marquee
                items={items}
                parts={{ root: { autoFill: true, pauseOnInteraction: true, 'aria-label': label } }}
              />
            </Case>
            <Case name="paused" width={width}>
              <Marquee
                items={items}
                parts={{ root: { autoFill: true, defaultPaused: true, 'aria-label': label } }}
              />
            </Case>
            <Case name="no-edges" width={width}>
              <Marquee
                items={items}
                edges={false}
                parts={{ root: { autoFill: true, 'aria-label': label } }}
              />
            </Case>
            <Case name="slow" width={width}>
              <Marquee
                items={items}
                parts={{ root: { autoFill: true, speed: 20, 'aria-label': label } }}
              />
            </Case>
            <Case name="vertical" width="12rem">
              <div style={{ blockSize: '12rem' }}>
                <Marquee
                  items={items}
                  edges
                  parts={{ root: { autoFill: true, side: 'bottom', 'aria-label': label } }}
                />
              </div>
            </Case>
            <Case name="vertical-reverse" width="12rem">
              <div style={{ blockSize: '12rem' }}>
                <Marquee
                  items={items}
                  parts={{ root: { autoFill: true, side: 'top', 'aria-label': label } }}
                />
              </div>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
