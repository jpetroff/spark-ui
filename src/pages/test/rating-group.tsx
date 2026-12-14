import { RatingGroup } from '@spark/rating-group/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

export default function RatingGroupTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty">
              <RatingGroup label="Rate this recipe" parts={{ root: { count: 5 } }} />
            </Case>
            <Case name="value">
              <RatingGroup
                label="Rate this recipe"
                parts={{ root: { count: 5, defaultValue: 3 } }}
              />
            </Case>
            <Case name="full">
              <RatingGroup
                label="Rate this recipe"
                parts={{ root: { count: 5, defaultValue: 5 } }}
              />
            </Case>
            <Case name="half">
              <RatingGroup
                label="Rate this recipe"
                parts={{ root: { count: 5, defaultValue: 2.5, allowHalf: true } }}
              />
            </Case>
            <Case name="ten">
              <RatingGroup
                label="Rate this recipe"
                parts={{ root: { count: 10, defaultValue: 7 } }}
              />
            </Case>
            <Case name="custom-icon">
              <RatingGroup
                label="Rate this recipe"
                icon={icons.fire}
                parts={{ root: { count: 5, defaultValue: 3 } }}
              />
            </Case>
            <Case name="read-only">
              <RatingGroup
                label="Rate this recipe"
                parts={{ root: { count: 5, defaultValue: 4, readOnly: true } }}
              />
            </Case>
            <Case name="disabled">
              <RatingGroup
                label="Rate this recipe"
                parts={{ root: { count: 5, defaultValue: 2, disabled: true } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
