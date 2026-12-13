import { Checkbox } from '@/components/ui/checkbox'

export default function CheckboxObject() {
  return (
    <Checkbox
      label="Email me product updates"
      parts={{
        root: {
          name: 'updates',
          defaultChecked: 'indeterminate',
          onCheckedChange: ({ checked }) => console.log(checked),
        },
        label: { className: 'newsletter-label' },
      }}
    />
  )
}
