# AngleSlider / parts

Customize individual parts.

```tsx
import { AngleSlider } from '{{ui}}/angle-slider'
import { Field } from '{{ui}}/field'

export default function AngleSliderParts() {
  return (
    <Field.Root>
      <AngleSlider.Root defaultValue={45} step={15}>
        <header style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
          <Field.Label>Wind direction</Field.Label>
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
    </Field.Root>
  )
}
```
