import { RadioGroup } from '@/components/ui/radio-group'

export default function RadioGroupObject() {
  return (
    <RadioGroup
      label="Theme"
      items={[
        { value: 'light', label: 'Light' },
        { value: 'dark', label: 'Dark' },
        { value: 'system', label: 'System' },
      ]}
      parts={{
        root: {
          name: 'theme',
          defaultValue: 'system',
          orientation: 'horizontal',
          onValueChange: ({ value }) => console.log(value),
        },
        itemText: { className: 'theme-option' },
      }}
    />
  )
}
