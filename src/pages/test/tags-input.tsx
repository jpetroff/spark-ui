import { TagsInput } from '@spark/tags-input/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

const width = '20rem'

export default function TagsInputTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty" width={width}>
              <Field label="Topics">
                <TagsInput />
              </Field>
            </Case>
            <Case name="placeholder" width={width}>
              <Field label="Topics">
                <TagsInput placeholder="Add a topic" />
              </Field>
            </Case>
            <Case name="tags" width={width}>
              <Field label="Topics">
                <TagsInput parts={{ root: { defaultValue: ['design', 'react'] } }} />
              </Field>
            </Case>
            <Case name="wrapping" width={width}>
              <Field label="Topics">
                <TagsInput
                  parts={{
                    root: {
                      defaultValue: [
                        'design',
                        'react',
                        'svelte',
                        'accessibility',
                        'tokens',
                        'themes',
                      ],
                    },
                  }}
                />
              </Field>
            </Case>
            <Case name="max-tags" width={width}>
              <Field label="Topics">
                <TagsInput parts={{ root: { defaultValue: ['one', 'two', 'three'], max: 3 } }} />
              </Field>
            </Case>
            <Case name="custom-delete-icon" width={width}>
              <Field label="Topics">
                <TagsInput
                  deleteIcon={icons.trash}
                  parts={{ root: { defaultValue: ['design', 'react'] } }}
                />
              </Field>
            </Case>
            <Case name="invalid" width={width}>
              <Field label="Topics">
                <TagsInput parts={{ root: { defaultValue: ['design'], invalid: true } }} />
              </Field>
            </Case>
            <Case name="read-only" width={width}>
              <Field label="Topics">
                <TagsInput parts={{ root: { defaultValue: ['design'], readOnly: true } }} />
              </Field>
            </Case>
            <Case name="disabled" width={width}>
              <Field label="Topics">
                <TagsInput parts={{ root: { defaultValue: ['design'], disabled: true } }} />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
