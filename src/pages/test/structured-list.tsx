import Projects from '@spark/structured-list/examples/object.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
export default function StructuredListTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="wide" width="56rem">
              <Projects />
            </Case>
            <Case name="narrow" width="20rem">
              <Projects />
            </Case>
            <Case name="headerless" width="40rem">
              <Projects showHeader={false} />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
