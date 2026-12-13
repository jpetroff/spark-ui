import { IconStarFilled } from '@tabler/icons-react'
import { RatingGroup } from '@/components/ui/rating-group'

export default function RatingGroupSlots() {
  return (
    <RatingGroup
      label={
        <>
          Rate <em>Spark UI</em>
        </>
      }
      icon={<IconStarFilled />}
      parts={{ root: { defaultValue: 4 } }}
    />
  )
}
