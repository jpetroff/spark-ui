import { Button } from '@spark/button/react.tsx'
import { ClientOnly } from '@spark/client-only/react.tsx'
import { Case, TestPage } from '../test-page.tsx'

export default function ClientOnlyTest() {
  return (
    <TestPage>
      <Case name="children">
        <ClientOnly fallback={<Button parts={{ button: { disabled: true } }}>Loading</Button>}>
          <Button>Ready</Button>
        </ClientOnly>
      </Case>
      <Case name="no-fallback">
        <ClientOnly>
          <Button>Ready</Button>
        </ClientOnly>
      </Case>
    </TestPage>
  )
}
