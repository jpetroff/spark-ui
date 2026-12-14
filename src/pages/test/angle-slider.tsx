import { AngleSlider } from '@spark/angle-slider/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

export default function AngleSliderTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="zero">
              <AngleSlider label="Rotation" parts={{ root: { defaultValue: 0 } }} />
            </Case>
            <Case name="default">
              <AngleSlider label="Rotation" parts={{ root: { defaultValue: 45 } }} />
            </Case>
            <Case name="stepped">
              <AngleSlider label="Rotation" parts={{ root: { defaultValue: 90, step: 15 } }} />
            </Case>
            <Case name="max">
              <AngleSlider label="Rotation" parts={{ root: { defaultValue: 315 } }} />
            </Case>
            <Case name="custom-marks">
              <AngleSlider
                label="Rotation"
                marks={[0, 90, 180, 270]}
                parts={{ root: { defaultValue: 270 } }}
              />
            </Case>
            <Case name="no-marks">
              <AngleSlider label="Rotation" marks={[]} parts={{ root: { defaultValue: 135 } }} />
            </Case>
            <Case name="read-only">
              <AngleSlider
                label="Rotation"
                parts={{ root: { defaultValue: 225, readOnly: true } }}
              />
            </Case>
            <Case name="disabled">
              <AngleSlider
                label="Rotation"
                parts={{ root: { defaultValue: 180, disabled: true } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
