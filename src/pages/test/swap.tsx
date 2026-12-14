import { Button } from '@spark/button/react.tsx'
import { Swap } from '@spark/swap/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

export default function SwapTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="off">
              <Swap on="Saved" off="Unsaved" />
            </Case>
            <Case name="on">
              <Swap on="Saved" off="Unsaved" parts={{ root: { swap: true } }} />
            </Case>
            <Case name="icons-off">
              <Swap on={icons.eye} off={icons.eyeOff} />
            </Case>
            <Case name="icons-on">
              <Swap on={icons.eye} off={icons.eyeOff} parts={{ root: { swap: true } }} />
            </Case>
            <Case name="in-button-off">
              <Button parts={{ button: { variant: 'outline', 'aria-pressed': false } }}>
                <Swap on="Saved" off="Save changes" />
              </Button>
            </Case>
            <Case name="in-button-on">
              <Button parts={{ button: { variant: 'outline', 'aria-pressed': true } }}>
                <Swap on="Saved" off="Save changes" parts={{ root: { swap: true } }} />
              </Button>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
