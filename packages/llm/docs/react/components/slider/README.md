# Slider

Adjust a number or range with one or more thumbs. Match the thumb count to the values and label each handle.

```tsx
import { Slider } from '{{ui}}/slider'
import { Field } from '{{ui}}/field'

;<Field label="Volume">
  <Slider parts={{ root: { defaultValue: [40] } }} />
</Field>
```

The track includes a filled range and a thumb with a hidden input.

Registry item: `slider-react`. See `guide installation` if missing.
