# AngleSlider

Pick an angle in degrees. Label the dial and choose marks that match the unit shown to users.

```tsx
import { AngleSlider } from '{{ui}}/angle-slider'
import { Field } from '{{ui}}/field'

;<Field label="Rotation">
  <AngleSlider marks={[0, 90, 180, 270]} />
</Field>
```

The dial includes a value readout and optional marks.

Registry item: `angle-slider-react`. See `guide installation` if missing.
