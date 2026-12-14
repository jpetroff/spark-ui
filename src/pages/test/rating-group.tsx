import { RatingGroup } from '@spark/rating-group/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

export default function RatingGroupTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty">
              <Field label="Rate this recipe">
                <RatingGroup parts={{ root: { count: 5 } }} />
              </Field>
            </Case>
            <Case name="value">
              <Field label="Rate this recipe">
                <RatingGroup parts={{ root: { count: 5, defaultValue: 3 } }} />
              </Field>
            </Case>
            <Case name="full">
              <Field label="Rate this recipe">
                <RatingGroup parts={{ root: { count: 5, defaultValue: 5 } }} />
              </Field>
            </Case>
            <Case name="half">
              <Field label="Rate this recipe">
                <RatingGroup parts={{ root: { count: 5, defaultValue: 2.5, allowHalf: true } }} />
              </Field>
            </Case>
            <Case name="ten">
              <Field label="Rate this recipe">
                <RatingGroup parts={{ root: { count: 10, defaultValue: 7 } }} />
              </Field>
            </Case>
            <Case name="custom-icon">
              <Field label="Rate this recipe">
                <RatingGroup icon={icons.fire} parts={{ root: { count: 5, defaultValue: 3 } }} />
              </Field>
            </Case>
            <Case name="read-only">
              <Field label="Rate this recipe">
                <RatingGroup parts={{ root: { count: 5, defaultValue: 4, readOnly: true } }} />
              </Field>
            </Case>
            <Case name="disabled">
              <Field label="Rate this recipe">
                <RatingGroup parts={{ root: { count: 5, defaultValue: 2, disabled: true } }} />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
