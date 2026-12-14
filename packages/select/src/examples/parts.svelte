<script lang="ts">
  import { Select, createListCollection } from '@spark/select/svelte.ts'

  const timezones = createListCollection({
    items: [
      { value: 'Europe/Berlin', label: 'Berlin', offset: 'UTC+1' },
      { value: 'Europe/London', label: 'London', offset: 'UTC+0' },
      { value: 'America/New_York', label: 'New York', offset: 'UTC−5' },
    ],
  })
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field.Root>
  <Field.Label>Time zone</Field.Label>
  <Select.Root collection={timezones} defaultValue={['Europe/Berlin']}>
    <Select.Control>
      <Select.Trigger>
        <Select.ValueText placeholder="Choose a time zone" />
        <Select.Indicator>⇅</Select.Indicator>
      </Select.Trigger>
    </Select.Control>
    <Select.Positioner>
      <Select.Content>
        {#each timezones.items as zone (zone.value)}
          <Select.Item item={zone}>
            <Select.ItemText>{zone.label}</Select.ItemText>
            <!-- Extra markup per option: the UTC offset. -->
            <small>{zone.offset}</small>
            <Select.ItemIndicator>✓</Select.ItemIndicator>
          </Select.Item>
        {/each}
      </Select.Content>
    </Select.Positioner>
    <Select.HiddenSelect name="timezone" />
  </Select.Root>
</Field.Root>
