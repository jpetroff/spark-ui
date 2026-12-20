# RatingGroup

Capture a rating. Describe the scale and expose the selected value independently of the icon.

```tsx
import { RatingGroup } from '{{ui}}/rating-group'
import { Field } from '{{ui}}/field'

;<Field label="Difficulty">
  <RatingGroup parts={{ root: { count: 5 } }} />
</Field>
```

The wrapper renders rating items and a hidden form control.

Registry item: `rating-group-react`. See `guide installation` if missing.
