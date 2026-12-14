import { Button } from '@spark/button/react.tsx'
import { FocusTrap } from '@spark/focus-trap/react.tsx'
import { Case, TestPage } from '../test-page.tsx'

const row = { display: 'flex', gap: '0.5rem' }

export default function FocusTrapTest() {
  return (
    <TestPage>
      <Case name="trapped">
        <FocusTrap style={row}>
          <Button parts={{ button: { variant: 'secondary' } }}>First</Button>
          <Button parts={{ button: { variant: 'secondary' } }}>Second</Button>
          <Button parts={{ button: { variant: 'outline' } }}>Third</Button>
        </FocusTrap>
      </Case>
      <Case name="disabled">
        <FocusTrap disabled style={row}>
          <Button parts={{ button: { variant: 'secondary' } }}>First</Button>
          <Button parts={{ button: { variant: 'secondary' } }}>Second</Button>
        </FocusTrap>
      </Case>
    </TestPage>
  )
}
