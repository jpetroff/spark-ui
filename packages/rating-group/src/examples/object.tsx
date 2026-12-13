import { RatingGroup } from '@/components/ui/rating-group'

export default function RatingGroupObject() {
  return (
    <RatingGroup
      label="Difficulty"
      parts={{
        root: {
          count: 3,
          allowHalf: true,
          defaultValue: 1.5,
          onValueChange: ({ value }) => console.log(value),
        },
        hiddenInput: { name: 'difficulty' },
      }}
    />
  )
}
