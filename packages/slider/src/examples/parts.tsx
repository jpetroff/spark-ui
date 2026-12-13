import { Slider } from '@/components/ui/slider'

export default function SliderParts() {
  return (
    <Slider.Root defaultValue={[20, 80]} minStepsBetweenThumbs={10}>
      <Slider.Label>Price range</Slider.Label>
      <Slider.Control>
        <Slider.Track>
          <Slider.Range />
        </Slider.Track>
        {[0, 1].map((index) => (
          <Slider.Thumb key={index} index={index}>
            <Slider.HiddenInput />
          </Slider.Thumb>
        ))}
      </Slider.Control>
      {/* Min and max readout under the track instead of one value text. */}
      <Slider.Context>
        {({ value: [min, max] }) => (
          <output style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>€{min}</span>
            <span>€{max}</span>
          </output>
        )}
      </Slider.Context>
    </Slider.Root>
  )
}
