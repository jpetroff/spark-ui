import getStroke from 'perfect-freehand'
import { SignaturePad } from '@spark/signature-pad/react.tsx'
import { getSvgPathFromStroke } from '@spark/signature-pad/common/zag/signature-pad/get-svg-path.ts'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

const signature = getSvgPathFromStroke(
  getStroke(
    Array.from({ length: 120 }, (_, i) => {
      const t = i / 119
      return [30 + t * 260, 100 - Math.sin(t * Math.PI * 3) * 35 * (1 - t * 0.4)]
    }),
    { size: 2, simulatePressure: false, thinning: 0.7, smoothing: 0.4, streamline: 0.6 },
  ),
)
const width = '22rem'

export default function SignaturePadTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty" width={width}>
              <Field label="Sign here">
                <SignaturePad />
              </Field>
            </Case>
            <Case name="signed" width={width}>
              <Field label="Sign here">
                <SignaturePad parts={{ root: { defaultPaths: [signature] } }} />
              </Field>
            </Case>
            <Case name="read-only" width={width}>
              <Field label="Sign here">
                <SignaturePad parts={{ root: { readOnly: true, defaultPaths: [signature] } }} />
              </Field>
            </Case>
            <Case name="disabled" width={width}>
              <Field label="Sign here">
                <SignaturePad parts={{ root: { disabled: true, defaultPaths: [signature] } }} />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
