import { TagsInput } from '@spark/tags-input/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const width = '20rem'

export default function TagsInputTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty" width={width}>
              <TagsInput label="Topics" />
            </Case>
            <Case name="placeholder" width={width}>
              <TagsInput label="Topics" placeholder="Add a topic" />
            </Case>
            <Case name="tags" width={width}>
              <TagsInput label="Topics" parts={{ root: { defaultValue: ['design', 'react'] } }} />
            </Case>
            <Case name="wrapping" width={width}>
              <TagsInput
                label="Topics"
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
            </Case>
            <Case name="max-tags" width={width}>
              <TagsInput
                label="Topics"
                parts={{ root: { defaultValue: ['one', 'two', 'three'], max: 3 } }}
              />
            </Case>
            <Case name="custom-delete-icon" width={width}>
              <TagsInput
                label="Topics"
                deleteIcon={icons.trash}
                parts={{ root: { defaultValue: ['design', 'react'] } }}
              />
            </Case>
            <Case name="invalid" width={width}>
              <TagsInput
                label="Topics"
                parts={{ root: { defaultValue: ['design'], invalid: true } }}
              />
            </Case>
            <Case name="read-only" width={width}>
              <TagsInput
                label="Topics"
                parts={{ root: { defaultValue: ['design'], readOnly: true } }}
              />
            </Case>
            <Case name="disabled" width={width}>
              <TagsInput
                label="Topics"
                parts={{ root: { defaultValue: ['design'], disabled: true } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
