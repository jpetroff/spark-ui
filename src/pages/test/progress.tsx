import { Progress } from '@spark/progress/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const values = [0, 40, 100] as const
const width = '18rem'

export default function ProgressTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            {values.map((value) => (
              <Case key={`linear-${value}`} name={`linear-${value}`} width={width}>
                <Progress label="Uploading report.pdf" parts={{ root: { defaultValue: value } }} />
              </Case>
            ))}
            <Case name="linear-no-value" width={width}>
              <Progress
                label="Uploading report.pdf"
                showValue={false}
                parts={{ root: { defaultValue: 40 } }}
              />
            </Case>
            <Case name="linear-indeterminate" width={width}>
              <Progress
                label="Preparing export"
                showValue={false}
                parts={{ root: { defaultValue: null } }}
              />
            </Case>
            <Case name="linear-custom-range" width={width}>
              <Progress label="Files" parts={{ root: { defaultValue: 3, min: 0, max: 8 } }} />
            </Case>
            {values.map((value) => (
              <Case key={`circular-${value}`} name={`circular-${value}`}>
                <Progress
                  label="Storage used"
                  type="circular"
                  parts={{ root: { defaultValue: value } }}
                />
              </Case>
            ))}
            <Case name="circular-no-value">
              <Progress
                label="Storage used"
                type="circular"
                showValue={false}
                parts={{ root: { defaultValue: 72 } }}
              />
            </Case>
            <Case name="circular-indeterminate">
              <Progress
                label="Syncing"
                type="circular"
                showValue={false}
                parts={{ root: { defaultValue: null } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
