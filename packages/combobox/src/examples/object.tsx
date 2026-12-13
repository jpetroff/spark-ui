import { Combobox } from '@/components/ui/combobox'

const countries = ['Austria', 'Belgium', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany']

export default function ComboboxObject() {
  return (
    <Combobox
      label="Countries"
      placeholder="Search countries"
      itemControl="checkbox"
      items={countries.map((name) => ({ value: name.toLowerCase(), label: name }))}
      parts={{
        root: {
          multiple: true,
          defaultValue: ['germany'],
          onValueChange: ({ value }) => console.log(value),
        },
        content: { className: 'country-list' },
      }}
    />
  )
}
