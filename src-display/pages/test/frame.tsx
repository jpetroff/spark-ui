import { Frame } from '@spark/frame/react.tsx'
import { Case, TestPage } from '../test-page.tsx'

const box = { inlineSize: '20rem', blockSize: '8rem', border: '1px solid currentColor' }

export default function FrameTest() {
  return (
    <TestPage>
      <Case name="default">
        <Frame title="Isolated preview" style={box}>
          <p style={{ fontFamily: 'sans-serif', margin: 16 }}>Inside the iframe.</p>
        </Frame>
      </Case>
      <Case name="empty">
        <Frame title="Empty preview" style={box} />
      </Case>
    </TestPage>
  )
}
