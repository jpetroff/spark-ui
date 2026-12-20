# TagsInput / parts

Customize individual parts.

```tsx
import { IconHash, IconX } from '@tabler/icons-react'
import { TagsInput } from '{{ui}}/tags-input'
import { Field } from '{{ui}}/field'

export default function TagsInputParts() {
  return (
    <Field.Root>
      <Field.Label>Topics</Field.Label>
      <TagsInput.Root defaultValue={['design', 'svelte']} max={5}>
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
    </Field.Root>
  )
}
```
