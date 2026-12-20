# PinInput

Enter a segmented verification code. Match the length to the code and preserve leading zeros.

```tsx
import { PinInput } from '{{ui}}/pin-input'
import { Field } from '{{ui}}/field'

;<Field label="Verification code">
  <PinInput length={6} />
</Field>
```

The wrapper creates one cell per character and a hidden input.

Registry item: `pin-input-react`. See `guide installation` if missing.
