import { NumberInput } from '@/components/ui/number-input'

export default function NumberInputObject() {
  return (
    <NumberInput
      label="Price"
      parts={{
        root: {
          defaultValue: '19.99',
          step: 0.5,
          min: 0,
          formatOptions: { style: 'currency', currency: 'EUR' },
          onValueChange: ({ valueAsNumber }) => console.log(valueAsNumber),
        },
        input: { name: 'price' },
      }}
    />
  )
}
