# RatingGroup / parts

Customize individual parts.

```tsx
import { IconHeart, IconHeartFilled } from '@tabler/icons-react'
import { RatingGroup } from '{{ui}}/rating-group'
import { Field } from '{{ui}}/field'

export default function RatingGroupParts() {
  return (
    <Field.Root>
      <Field.Label>How was your stay?</Field.Label>
      <RatingGroup.Root count={5} defaultValue={3} name="rating">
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
    </Field.Root>
  )
}
```
