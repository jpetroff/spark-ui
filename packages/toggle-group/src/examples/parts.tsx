import { IconBold, IconItalic, IconUnderline } from '@tabler/icons-react'
import { ToggleGroup } from '@/components/ui/toggle-group'

export default function ToggleGroupParts() {
  return (
    <ToggleGroup.Root multiple defaultValue={['bold']} aria-label="Text style">
      <ToggleGroup.Item value="bold" aria-label="Bold">
        <IconBold />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="italic" aria-label="Italic">
        <IconItalic />
      </ToggleGroup.Item>
      <span role="separator" aria-orientation="vertical" />
      <ToggleGroup.Item value="underline" aria-label="Underline">
        <IconUnderline />
      </ToggleGroup.Item>
    </ToggleGroup.Root>
  )
}
