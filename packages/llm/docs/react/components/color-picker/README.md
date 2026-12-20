# ColorPicker

Choose a color visually or from swatches. Expose alpha controls only where transparency is supported.

```tsx
import { ColorPicker } from '{{ui}}/color-picker'
import { Field } from '{{ui}}/field'

;<Field label="Accent">
  <ColorPicker swatches={['#2563eb', '#10b981']} />
</Field>
```

The picker combines color controls with optional swatches.

Registry item: `color-picker-react`. See `guide installation` if missing.
