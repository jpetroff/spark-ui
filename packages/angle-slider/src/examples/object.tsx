import { AngleSlider } from '@/components/ui/angle-slider'

export default function AngleSliderObject() {
  return (
    <AngleSlider
      label="Rotation"
      marks={[0, 90, 180, 270]}
      parts={{
        root: { defaultValue: 90, step: 15, onValueChangeEnd: ({ value }) => console.log(value) },
        valueText: { className: 'rotation-value' },
      }}
    />
  )
}
