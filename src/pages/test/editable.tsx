import { Editable } from '@spark/editable/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

const width = '20rem'

export default function EditableTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="preview" width={width}>
              <Field label="Project name">
                <Editable parts={{ root: { defaultValue: 'Spark UI' } }} />
              </Field>
            </Case>
            <Case name="empty" width={width}>
              <Field label="Project name">
                <Editable parts={{ root: { placeholder: 'Untitled project' } }} />
              </Field>
            </Case>
            <Case name="editing" width={width}>
              <Field label="Project name">
                <Editable parts={{ root: { defaultValue: 'Spark UI', defaultEdit: true } }} />
              </Field>
            </Case>
            <Case name="invalid" width={width}>
              <Field label="Project name">
                <Editable parts={{ root: { defaultValue: 'Spark UI', invalid: true } }} />
              </Field>
            </Case>
            <Case name="read-only" width={width}>
              <Field label="Project name">
                <Editable parts={{ root: { defaultValue: 'Spark UI', readOnly: true } }} />
              </Field>
            </Case>
            <Case name="disabled" width={width}>
              <Field label="Project name">
                <Editable parts={{ root: { defaultValue: 'Spark UI', disabled: true } }} />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
