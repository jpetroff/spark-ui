# FocusTrap

Constrain keyboard focus while a region is active. Include a way to leave the region and restore focus.

```tsx
import { FocusTrap } from '{{ui}}/focus-trap'

export default function Example() {
  return (
    <FocusTrap disabled={true}>
      <button type="button">Continue</button>
    </FocusTrap>
  )
}
```

disabled suspends trapping. initialFocus, fallbackFocus and returnFocusOnDeactivate control focus transitions.

Registry item: `focus-trap-react`. See `guide installation` if missing.
