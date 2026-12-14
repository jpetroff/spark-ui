import { IconCheck, IconSelector } from '@tabler/icons-react'
import { Select, createListCollection } from '@/components/ui/select'
import { Field } from '@/components/ui/field'

const timezones = createListCollection({
  items: [
    { value: 'Europe/Berlin', label: 'Berlin', offset: 'UTC+1' },
    { value: 'Europe/London', label: 'London', offset: 'UTC+0' },
    { value: 'America/New_York', label: 'New York', offset: 'UTC−5' },
  ],
})

export default function SelectParts() {
  return (
    <Field.Root>
      <Field.Label>Time zone</Field.Label>
      <Select.Root collection={timezones} defaultValue={['Europe/Berlin']}>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="Choose a time zone" />
            <Select.Indicator>
              <IconSelector />
            </Select.Indicator>
          </Select.Trigger>
        </Select.Control>
        <Select.Positioner>
          <Select.Content>
            {timezones.items.map((zone) => (
              <Select.Item key={zone.value} item={zone}>
                <Select.ItemText>{zone.label}</Select.ItemText>
                {/* Extra markup per option: the UTC offset. */}
                <small>{zone.offset}</small>
                <Select.ItemIndicator>
                  <IconCheck />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Positioner>
        <Select.HiddenSelect name="timezone" />
      </Select.Root>
    </Field.Root>
  )
}
