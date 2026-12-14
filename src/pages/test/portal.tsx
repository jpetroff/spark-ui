import { useRef } from 'react'
import { Button } from '@spark/button/react.tsx'
import { Portal } from '@spark/portal/react.tsx'
import { Case, TestPage } from '../test-page.tsx'

function CustomContainer() {
  const container = useRef<HTMLDivElement>(null)
  return (
    <>
      <div ref={container} data-test="portal-target" />
      <Portal container={container}>
        <Button>Inside container</Button>
      </Portal>
    </>
  )
}

/** Each portal holds a button; data-test on the case shows where it would have rendered. */
export default function PortalTest() {
  return (
    <TestPage>
      <Case name="body">
        <Portal>
          <div data-test="portal-body-content">
            <Button>In document body</Button>
          </div>
        </Portal>
      </Case>
      <Case name="disabled">
        <Portal disabled>
          <Button>Inline</Button>
        </Portal>
      </Case>
      <Case name="custom-container">
        <CustomContainer />
      </Case>
    </TestPage>
  )
}
