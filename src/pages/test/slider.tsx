import { Slider } from '@spark/slider/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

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
              <Slider label="Volume" parts={{ root: { defaultValue: [0] } }} />
            </Case>
            <Case name="value" width={width}>
              <Slider label="Volume" parts={{ root: { defaultValue: [40] } }} />
            </Case>
            <Case name="max" width={width}>
              <Slider label="Volume" parts={{ root: { defaultValue: [100] } }} />
            </Case>
            <Case name="no-value" width={width}>
              <Slider label="Volume" showValue={false} parts={{ root: { defaultValue: [40] } }} />
            </Case>
            <Case name="range" width={width}>
              <Slider
                label="Price"
                thumbs={2}
                parts={{ root: { defaultValue: [20, 80], minStepsBetweenThumbs: 5 } }}
              />
            </Case>
            <Case name="marks" width={width}>
              <Slider
                label="Quality"
                marks={marks}
                parts={{ root: { defaultValue: [50], step: 50 } }}
              />
            </Case>
            <Case name="invalid" width={width}>
              <Slider label="Volume" parts={{ root: { defaultValue: [90], invalid: true } }} />
            </Case>
            <Case name="read-only" width={width}>
              <Slider label="Volume" parts={{ root: { defaultValue: [40], readOnly: true } }} />
            </Case>
            <Case name="disabled" width={width}>
              <Slider label="Volume" parts={{ root: { defaultValue: [40], disabled: true } }} />
            </Case>
            <Case name="vertical" height="14rem">
              <Slider
                label="Volume"
                parts={{ root: { defaultValue: [60], orientation: 'vertical' } }}
              />
            </Case>
            <Case name="vertical-range" height="14rem">
              <Slider
                label="Price"
                thumbs={2}
                parts={{ root: { defaultValue: [20, 80], orientation: 'vertical' } }}
              />
            </Case>
            <Case name="vertical-marks" height="14rem">
              <Slider
                label="Quality"
                marks={marks}
                parts={{ root: { defaultValue: [50], step: 50, orientation: 'vertical' } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
