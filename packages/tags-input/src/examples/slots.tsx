import { IconTags, IconX } from '@tabler/icons-react'
import { TagsInput } from '@/components/ui/tags-input'

export default function TagsInputSlots() {
  return (
    <TagsInput
      label={
        <>
          <IconTags aria-hidden="true" size="1em" /> Labels <small>(press Enter to add)</small>
        </>
      }
      deleteIcon={<IconX />}
      parts={{ root: { defaultValue: ['bug', 'p1'] } }}
    />
  )
}
