import { Select } from '@/components/ui/select'

const languages = { en: 'English', de: 'Deutsch', fr: 'Français', ja: '日本語' }

export default function SelectObject() {
  return (
    <Select
      label="Languages"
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
  )
}
