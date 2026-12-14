import { Toggle } from '@spark/toggle/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

export default function ToggleTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="off">
              <Toggle>Bold</Toggle>
            </Case>
            <Case name="on">
              <Toggle parts={{ root: { defaultPressed: true } }}>Bold</Toggle>
            </Case>
            <Case name="off-disabled">
              <Toggle parts={{ root: { disabled: true } }}>Bold</Toggle>
            </Case>
            <Case name="on-disabled">
              <Toggle parts={{ root: { defaultPressed: true, disabled: true } }}>Bold</Toggle>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
