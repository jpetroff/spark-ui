# Dialog

Request a decision in a modal. Supply a title, an accessible close action and a trigger that can regain focus.

```tsx
import { Dialog } from '{{ui}}/dialog'

;<Dialog title="Edit profile" trigger="Edit">
  Update your details.
</Dialog>
```

Includes backdrop, positioner, titled content and a close button.

Registry item: `dialog-react`. See `guide installation` if missing.
