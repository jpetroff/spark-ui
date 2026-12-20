# Editable

Switch between preview and inline editing. Label the edit, submit and cancel controls.

```tsx
import { Editable } from '{{ui}}/editable'
import { Field } from '{{ui}}/field'

;<Field label="Project">
  <Editable parts={{ root: { defaultValue: 'Spark' } }} />
</Field>
```

The preview switches to an editor with submit and cancel controls.

Registry item: `editable-react`. See `guide installation` if missing.
