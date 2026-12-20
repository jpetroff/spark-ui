# ToggleGroup

Coordinate related toggle buttons. Choose single or multiple selection and label the group.

```svelte
<script lang="ts">
  import { ToggleGroup } from '{{ui}}/toggle-group'
</script>

<ToggleGroup label="Days" items={[{ value: 'sat', label: 'Sat' }, { value: 'sun', label: 'Sun' }]} />
```

A labeled group coordinates the toggle items.

Registry item: `toggle-group-svelte`. See `guide installation` if missing.
