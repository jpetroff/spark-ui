import { QrCode } from '@spark/qr-code/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const url = 'https://spark-ui.dev'

export default function QrCodeTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="default">
              <QrCode label="Link to spark-ui.dev" parts={{ root: { defaultValue: url } }} />
            </Case>
            <Case name="long-value">
              <QrCode
                label="Invite link"
                parts={{ root: { defaultValue: `${url}/invite/7f3k2?ref=${'x'.repeat(80)}` } }}
              />
            </Case>
            <Case name="download">
              <QrCode
                label="Link to spark-ui.dev"
                downloadLabel="Download PNG"
                parts={{ root: { defaultValue: url } }}
              />
            </Case>
            <Case name="overlay">
              <QrCode
                label="Link to spark-ui.dev"
                overlay={<strong>S</strong>}
                parts={{ root: { defaultValue: url, encoding: { ecc: 'H' } } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
