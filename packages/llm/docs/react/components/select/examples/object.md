# Select / object

Use the assembled component.

```tsx
import { Select } from '{{ui}}/select'
import { Field } from '{{ui}}/field'

const languages = { en: 'English', de: 'Deutsch', fr: 'Français', ja: '日本語' }

export default function SelectObject() {
  return (
    <Field label="Languages">
      <Select
        placeholder="Pick languages"
        itemControl="checkbox"
        items={Object.entries(languages).map(([value, label]) => ({ value, label }))}
        parts={{
          root: {
            multiple: true,
            defaultValue: ['en'],
            onValueChange: ({ value }) => console.log(value),
          },
          hiddenSelect: { name: 'languages' },
        }}
      />
    </Field>
  )
}
```
