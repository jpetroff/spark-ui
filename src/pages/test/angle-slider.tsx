import { AngleSlider } from '@spark/angle-slider/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

export default function AngleSliderTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="zero">
              <Field label="Rotation">
                <AngleSlider parts={{ root: { defaultValue: 0 } }} />
              </Field>
            </Case>
            <Case name="default">
              <Field label="Rotation">
                <AngleSlider parts={{ root: { defaultValue: 45 } }} />
              </Field>
            </Case>
            <Case name="stepped">
              <Field label="Rotation">
                <AngleSlider parts={{ root: { defaultValue: 90, step: 15 } }} />
              </Field>
            </Case>
            <Case name="max">
              <Field label="Rotation">
                <AngleSlider parts={{ root: { defaultValue: 315 } }} />
              </Field>
            </Case>
            <Case name="custom-marks">
              <Field label="Rotation">
                <AngleSlider marks={[0, 90, 180, 270]} parts={{ root: { defaultValue: 270 } }} />
              </Field>
            </Case>
            <Case name="no-marks">
              <Field label="Rotation">
                <AngleSlider marks={[]} parts={{ root: { defaultValue: 135 } }} />
              </Field>
            </Case>
            <Case name="read-only">
              <Field label="Rotation">
                <AngleSlider parts={{ root: { defaultValue: 225, readOnly: true } }} />
              </Field>
            </Case>
            <Case name="disabled">
              <Field label="Rotation">
                <AngleSlider parts={{ root: { defaultValue: 180, disabled: true } }} />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
