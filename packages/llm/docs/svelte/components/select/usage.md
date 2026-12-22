# Select usage

Pass a string to `value` and update it in `onchange`. Use `''` for no selection.

```svelte
<Select {items} value={plan} onchange={(event) => (plan = event.currentTarget.value)} />
```

For multiple selections, set `parts.root.multiple`, pass a string array and read `Array.from(event.currentTarget.selectedOptions, (option) => option.value)`. Set `parts.root.name` for form submission.

For uncontrolled use, omit `value` and supply an initial array through `parts.root.defaultValue`. The lower-level `parts.root.value` and `parts.root.onValueChange` API also supports arrays for single selections.

Check `SelectProps` in your installed `{{ui}}/select` entry (index.ts) for the complete local API.

For the interaction pattern, responsibilities and verification, see `guide pattern-select`.
