import { IconHash, IconX } from '@tabler/icons-react'
import { TagsInput } from '@/components/ui/tags-input'

export default function TagsInputParts() {
  return (
    <TagsInput.Root defaultValue={['design', 'svelte']} max={5}>
      <TagsInput.Label>Topics</TagsInput.Label>
      <TagsInput.Control>
        <TagsInput.Context>
          {({ value }) =>
            value.map((tag, index) => (
              <TagsInput.Item key={tag} index={index} value={tag}>
                <TagsInput.ItemPreview>
                  <IconHash aria-hidden="true" size="1em" />
                  <TagsInput.ItemText>{tag}</TagsInput.ItemText>
                  <TagsInput.ItemDeleteTrigger aria-label={`Remove ${tag}`}>
                    <IconX />
                  </TagsInput.ItemDeleteTrigger>
                </TagsInput.ItemPreview>
                <TagsInput.ItemInput />
              </TagsInput.Item>
            ))
          }
        </TagsInput.Context>
        <TagsInput.Input placeholder="Add a topic" />
      </TagsInput.Control>
      <TagsInput.Context>
        {({ value }) => <small>{5 - value.length} topics left</small>}
      </TagsInput.Context>
      <TagsInput.HiddenInput name="topics" />
    </TagsInput.Root>
  )
}
