import { IconCheck } from '@tabler/icons-react'
import { Listbox, createListCollection } from '@/components/ui/listbox'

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
    <Listbox.Root collection={collection} defaultValue={['inbox']}>
      <Listbox.Label>Folder</Listbox.Label>
      <Listbox.Content>
        {['Mail', 'Labels'].map((group) => (
          <Listbox.ItemGroup key={group}>
            <Listbox.ItemGroupLabel>{group}</Listbox.ItemGroupLabel>
            {collection.items
              .filter((item) => item.group === group)
              .map((item) => (
                <Listbox.Item key={item.value} item={item}>
                  <Listbox.ItemText>{item.label}</Listbox.ItemText>
                  <Listbox.ItemIndicator>
                    <IconCheck />
                  </Listbox.ItemIndicator>
                </Listbox.Item>
              ))}
          </Listbox.ItemGroup>
        ))}
      </Listbox.Content>
    </Listbox.Root>
  )
}
