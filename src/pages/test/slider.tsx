import { Slider } from '@spark/slider/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

const width = '18rem'
const marks = [
  { value: 0, label: 'Low' },
  { value: 50, label: 'Medium' },
  { value: 100, label: 'High' },
]

export default function SliderTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="min" width={width}>
              <Field label="Volume">
                <Slider parts={{ root: { defaultValue: [0] } }} />
              </Field>
            </Case>
            <Case name="value" width={width}>
              <Field label="Volume">
                <Slider parts={{ root: { defaultValue: [40] } }} />
              </Field>
            </Case>
            <Case name="max" width={width}>
              <Field label="Volume">
                <Slider parts={{ root: { defaultValue: [100] } }} />
              </Field>
            </Case>
            <Case name="no-value" width={width}>
              <Field label="Volume">
                <Slider showValue={false} parts={{ root: { defaultValue: [40] } }} />
              </Field>
            </Case>
            <Case name="range" width={width}>
              <Field label="Price">
                <Slider
                  thumbs={2}
                  parts={{ root: { defaultValue: [20, 80], minStepsBetweenThumbs: 5 } }}
                />
              </Field>
            </Case>
            <Case name="marks" width={width}>
              <Field label="Quality">
                <Slider marks={marks} parts={{ root: { defaultValue: [50], step: 50 } }} />
              </Field>
            </Case>
            <Case name="invalid" width={width}>
              <Field label="Volume">
                <Slider parts={{ root: { defaultValue: [90], invalid: true } }} />
              </Field>
            </Case>
            <Case name="read-only" width={width}>
              <Field label="Volume">
                <Slider parts={{ root: { defaultValue: [40], readOnly: true } }} />
              </Field>
            </Case>
            <Case name="disabled" width={width}>
              <Field label="Volume">
                <Slider parts={{ root: { defaultValue: [40], disabled: true } }} />
              </Field>
            </Case>
            <Case name="vertical" height="14rem">
              <Field label="Volume">
                <Slider parts={{ root: { defaultValue: [60], orientation: 'vertical' } }} />
              </Field>
            </Case>
            <Case name="vertical-range" height="14rem">
              <Field label="Price">
                <Slider
                  thumbs={2}
                  parts={{ root: { defaultValue: [20, 80], orientation: 'vertical' } }}
                />
              </Field>
            </Case>
            <Case name="vertical-marks" height="14rem">
              <Field label="Quality">
                <Slider
                  marks={marks}
                  parts={{ root: { defaultValue: [50], step: 50, orientation: 'vertical' } }}
                />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
