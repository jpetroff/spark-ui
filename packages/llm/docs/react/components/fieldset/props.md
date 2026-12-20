# Fieldset props

Check `FieldsetProps` in your installed `{{ui}}/fieldset` entry (index.tsx) for the complete local API.

- `legend` (required) — `ReactNode` — Group caption.
- `helperText` — `ReactNode` — Supporting text under the group.
- `errorText` — `ReactNode` — Message shown while parts.root.invalid is true.
- `children` — `ReactNode` — Controls in the group, such as Field, Checkbox or RadioGroup. The legend names a RadioGroup or SegmentGroup inside.

## Parts

- `parts.root` — invalid, disabled and native fieldset props.
- `parts.legend` — Legend props.
- `parts.helperText` — Helper text props.
- `parts.errorText` — Error text props.
