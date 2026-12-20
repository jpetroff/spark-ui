# ColorPicker / parts

Customize individual parts.

```tsx
import { ColorPicker, parseColor } from '{{ui}}/color-picker'
import { Field } from '{{ui}}/field'

const brand = ['#2563eb', '#10b981', '#f59e0b', '#ef4444']

export default function ColorPickerParts() {
  return (
    <Field.Root>
      <Field.Label>Accent color</Field.Label>
      <ColorPicker.Root defaultValue={parseColor('#2563eb')}>
        <ColorPicker.Control>
          <ColorPicker.Trigger>
            <ColorPicker.TransparencyGrid />
            <ColorPicker.ValueSwatch />
          </ColorPicker.Trigger>
          <ColorPicker.ChannelInput channel="hex" />
        </ColorPicker.Control>
        <ColorPicker.Positioner>
          <ColorPicker.Content>
            {/* Hue slider and swatches only: no saturation area, no alpha. */}
            <ColorPicker.ChannelSlider channel="hue">
              <ColorPicker.ChannelSliderTrack />
              <ColorPicker.ChannelSliderThumb />
            </ColorPicker.ChannelSlider>
            <ColorPicker.SwatchGroup>
              {brand.map((color) => (
                <ColorPicker.SwatchTrigger key={color} value={color}>
                  <ColorPicker.Swatch value={color} />
                </ColorPicker.SwatchTrigger>
              ))}
            </ColorPicker.SwatchGroup>
          </ColorPicker.Content>
        </ColorPicker.Positioner>
        <ColorPicker.HiddenInput name="accent" />
      </ColorPicker.Root>
    </Field.Root>
  )
}
```
