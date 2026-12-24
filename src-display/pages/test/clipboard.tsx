import { Clipboard } from '@spark/clipboard/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const value = 'https://spark-ui.dev/invite/7f3k2'
const width = '22rem'

export default function ClipboardTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="default" width={width}>
              <Clipboard label="Invite link" parts={{ root: { defaultValue: value } }} />
            </Case>
            <Case name="custom-labels" width={width}>
              <Clipboard
                label="API key"
                copyLabel="Copy API key"
                copiedLabel="API key copied"
                parts={{ root: { defaultValue: 'sk_live_51H8kQ2' } }}
              />
            </Case>
            <Case name="custom-icons" width={width}>
              <Clipboard
                label="Invite link"
                icon={icons.file}
                copiedIcon={icons.star}
                parts={{ root: { defaultValue: value } }}
              />
            </Case>
            <Case name="long-value" width={width}>
              <Clipboard
                label="Invite link"
                parts={{ root: { defaultValue: `${value}?ref=${'a'.repeat(64)}` } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
