import { IconHeart, IconHeartFilled } from '@tabler/icons-react'
import { RatingGroup } from '@/components/ui/rating-group'

export default function RatingGroupParts() {
  return (
    <RatingGroup.Root count={5} defaultValue={3} name="rating">
      <RatingGroup.Label>How was your stay?</RatingGroup.Label>
      <RatingGroup.Control>
        <RatingGroup.Context>
          {({ items }) =>
            items.map((index) => (
              <RatingGroup.Item key={index} index={index}>
                <RatingGroup.ItemContext>
                  {({ highlighted }) => (highlighted ? <IconHeartFilled /> : <IconHeart />)}
                </RatingGroup.ItemContext>
              </RatingGroup.Item>
            ))
          }
        </RatingGroup.Context>
      </RatingGroup.Control>
      <RatingGroup.HiddenInput />
    </RatingGroup.Root>
  )
}
