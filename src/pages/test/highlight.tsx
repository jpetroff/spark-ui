import { Highlight } from '@spark/highlight/react.tsx'
import { Case, TestPage } from '../test-page.tsx'

const text = 'Components you own. Build with Spark UI.'

export default function HighlightTest() {
  return (
    <TestPage>
      <Case name="single">
        <Highlight text={text} query="own" />
      </Case>
      <Case name="multiple-terms">
        <Highlight text={text} query={['Components', 'Spark']} />
      </Case>
      <Case name="case-sensitive">
        <Highlight text="Spark and spark" query="Spark" ignoreCase={false} />
      </Case>
      <Case name="exact-match">
        <Highlight text="own owner owned" query="own" exactMatch />
      </Case>
      <Case name="match-all-off">
        <Highlight text="own owner owned" query="own" matchAll={false} />
      </Case>
      <Case name="no-match">
        <Highlight text={text} query="missing" />
      </Case>
      <Case name="styled">
        <Highlight
          text={text}
          query="own"
          style={{
            background: 'var(--color-background-warning)',
            color: 'var(--color-text-warning)',
            paddingInline: 'var(--space-list-inset)',
            borderRadius: 'var(--radius-control)',
          }}
        />
      </Case>
    </TestPage>
  )
}
