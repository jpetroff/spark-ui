import { Tag } from '@spark/tag/react.tsx'
import TopicFilter from '@spark/tag/examples/slots.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
export default function TagTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="default">
              <Tag>Design</Tag>
            </Case>
            <Case name="highlighted">
              <Tag data-highlighted="">Design</Tag>
            </Case>
            <Case name="action">
              <TopicFilter />
            </Case>
            <Case name="long" width="9rem">
              <Tag>Internationalization and localization</Tag>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
