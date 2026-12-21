# Combobox / parts

Customize individual parts.

```tsx
import { useMemo, useState } from 'react'
import { IconCheck, IconChevronDown, IconX } from '@tabler/icons-react'
import { Combobox, createListCollection } from '{{ui}}/combobox'
import { Field } from '{{ui}}/field'

const frameworks = [
  { value: 'react', label: 'React', group: 'Libraries' },
  { value: 'svelte', label: 'Svelte', group: 'Libraries' },
  { value: 'next', label: 'Next.js', group: 'Meta-frameworks' },
  { value: 'sveltekit', label: 'SvelteKit', group: 'Meta-frameworks' },
]

export default function ComboboxParts() {
  const [query, setQuery] = useState('')
  const collection = useMemo(
    () =>
      createListCollection({
        items: frameworks.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())),
      }),
    [query],
  )
  const groups = [...new Set(collection.items.map((item) => item.group))]
  return (
    <Field.Root>
      <Field.Label>Framework</Field.Label>
      <Combobox.Root
        collection={collection}
        onInputValueChange={({ inputValue, reason }) =>
          setQuery(reason === 'input-change' ? inputValue : '')
        }
      >
        <Combobox.Control>
          <Combobox.Input placeholder="Type to filter" />
          <Combobox.ClearTrigger aria-label="Clear value">
            <IconX />
          </Combobox.ClearTrigger>
          <Combobox.Trigger aria-label="Show frameworks">
            <IconChevronDown />
          </Combobox.Trigger>
        </Combobox.Control>
        <Combobox.Positioner>
          <Combobox.Content>
            <Combobox.Empty>Nothing matches “{query}”</Combobox.Empty>
            {/* Build groups from the filtered collection so empty groups disappear. */}
            {groups.map((group) => (
              <Combobox.ItemGroup key={group}>
                <Combobox.ItemGroupLabel>{group}</Combobox.ItemGroupLabel>
                {collection.items
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <Combobox.Item key={item.value} item={item} data-combo="block">
                      <span data-combo="mid">
                        <Combobox.ItemText>{item.label}</Combobox.ItemText>
                      </span>
                      <span data-combo="trailing">
                        <Combobox.ItemIndicator>
                          <IconCheck />
                        </Combobox.ItemIndicator>
                      </span>
                    </Combobox.Item>
                  ))}
              </Combobox.ItemGroup>
            ))}
          </Combobox.Content>
        </Combobox.Positioner>
      </Combobox.Root>
    </Field.Root>
  )
}
```
