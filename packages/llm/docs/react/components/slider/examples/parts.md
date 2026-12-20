# Slider / parts

Customize individual parts.

```tsx
import { Slider } from '{{ui}}/slider'
import { Field } from '{{ui}}/field'

export default function SliderParts() {
  return (
    <Field.Root>
      <Field.Label>Price range</Field.Label>
      <Slider.Root defaultValue={[20, 80]} minStepsBetweenThumbs={10}>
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
    </Field.Root>
  )
}
```
