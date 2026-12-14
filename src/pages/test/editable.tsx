import { Editable } from '@spark/editable/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const width = '20rem'

export default function EditableTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="preview" width={width}>
              <Editable label="Project name" parts={{ root: { defaultValue: 'Spark UI' } }} />
            </Case>
            <Case name="empty" width={width}>
              <Editable
                label="Project name"
                parts={{ root: { placeholder: 'Untitled project' } }}
              />
            </Case>
            <Case name="editing" width={width}>
              <Editable
                label="Project name"
                parts={{ root: { defaultValue: 'Spark UI', defaultEdit: true } }}
              />
            </Case>
            <Case name="invalid" width={width}>
              <Editable
                label="Project name"
                parts={{ root: { defaultValue: 'Spark UI', invalid: true } }}
              />
            </Case>
            <Case name="read-only" width={width}>
              <Editable
                label="Project name"
                parts={{ root: { defaultValue: 'Spark UI', readOnly: true } }}
              />
            </Case>
            <Case name="disabled" width={width}>
              <Editable
                label="Project name"
                parts={{ root: { defaultValue: 'Spark UI', disabled: true } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
