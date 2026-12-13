import { Slider } from '@/components/ui/slider'

export default function SliderObject() {
  return (
    <Slider
      label="Temperature"
      thumbs={2}
      marks={[
        { value: 16, label: '16°' },
        { value: 21, label: 'Eco' },
        { value: 28, label: '28°' },
      ]}
      parts={{
        root: {
          min: 16,
          max: 28,
          step: 0.5,
          defaultValue: [19, 23],
          onValueChangeEnd: ({ value }) => console.log(value),
        },
        range: { className: 'comfort-range' },
      }}
    />
  )
}
