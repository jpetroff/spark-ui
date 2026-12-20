# Listbox / parts

Customize individual parts.

```tsx
import { IconCheck } from '@tabler/icons-react'
import { Listbox, createListCollection } from '{{ui}}/listbox'
import { Field } from '{{ui}}/field'

const collection = createListCollection({
  items: [
    { value: 'inbox', label: 'Inbox', group: 'Mail' },
    { value: 'sent', label: 'Sent', group: 'Mail' },
    { value: 'todo', label: 'To do', group: 'Labels' },
    { value: 'later', label: 'Later', group: 'Labels' },
  ],
})

export default function ListboxParts() {
  return (
    <Field.Root>
      <Field.Label>Folder</Field.Label>
      <Listbox.Root collection={collection} defaultValue={['inbox']}>
        <Listbox.Content>
          {['Mail', 'Labels'].map((group) => (
            <Listbox.ItemGroup key={group}>
              <Listbox.ItemGroupLabel>{group}</Listbox.ItemGroupLabel>
              {collection.items
                .filter((item) => item.group === group)
                .map((item) => (
                  <Listbox.Item key={item.value} item={item} data-combo="block">
                    <span data-combo="mid">
                      <Listbox.ItemText>{item.label}</Listbox.ItemText>
                    </span>
                    <span data-combo="trailing">
                      <Listbox.ItemIndicator>
                        <IconCheck />
                      </Listbox.ItemIndicator>
                    </span>
                  </Listbox.Item>
                ))}
            </Listbox.ItemGroup>
          ))}
        </Listbox.Content>
      </Listbox.Root>
    </Field.Root>
  )
}
```
