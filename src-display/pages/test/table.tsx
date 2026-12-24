import Members from '@spark/table/examples/object.tsx'
import Seats from '@spark/table/examples/parts.tsx'
import Storage from '@spark/table/examples/slots.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

export default function TableTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="wide" width="56rem">
              <Members />
            </Case>
            <Case name="narrow" width="20rem">
              <Members />
            </Case>
            <Case name="footer" width="36rem">
              <Seats />
            </Case>
            <Case name="span" width="36rem">
              <Storage />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
