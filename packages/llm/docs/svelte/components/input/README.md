# Input

Capture text or use the related Textarea and NativeSelect exports. Pair controls with Field and set a form name.

```svelte
<script lang="ts">
  import { Input } from '{{ui}}/input'
</script>

<Input aria-label="Username" name="username" />
```

Native input props reach the input. The surrounding control box owns the focus ring.

Registry item: `input-svelte`. See `guide installation` if missing.
