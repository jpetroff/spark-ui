import { AngleSlider } from '@/components/ui/angle-slider'

export default function AngleSliderParts() {
  return (
    <AngleSlider.Root defaultValue={45} step={15}>
      <header style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
        <AngleSlider.Label>Wind direction</AngleSlider.Label>
        <AngleSlider.ValueText />
      </header>
      <AngleSlider.Control>
        <AngleSlider.MarkerGroup>
          {[0, 90, 180, 270].map((value) => (
            <AngleSlider.Marker key={value} value={value} />
          ))}
        </AngleSlider.MarkerGroup>
        <AngleSlider.Thumb />
      </AngleSlider.Control>
      <AngleSlider.HiddenInput name="wind" />
    </AngleSlider.Root>
  )
}
