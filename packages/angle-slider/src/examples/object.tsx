import { AngleSlider } from '@/components/ui/angle-slider'
import { Field } from '@/components/ui/field'

export default function AngleSliderObject() {
  return (
    <Field label="Rotation">
      <AngleSlider
        marks={[0, 90, 180, 270]}
        parts={{
          root: { defaultValue: 90, step: 15, onValueChangeEnd: ({ value }) => console.log(value) },
          valueText: { className: 'rotation-value' },
        }}
      />
    </Field>
  )
}
