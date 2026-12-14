import { Checkbox } from '@/components/ui/checkbox'

export default function CheckboxObject() {
  return (
    <Checkbox
      parts={{
        root: {
          name: 'updates',
          defaultChecked: 'indeterminate',
          onCheckedChange: ({ checked }) => console.log(checked),
        },
        label: { className: 'newsletter-label' },
      }}
    >
      Email me product updates
    </Checkbox>
  )
}
