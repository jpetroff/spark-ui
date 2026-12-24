import { Pagination } from '@spark/pagination/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

export default function PaginationTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="first-page">
              <Pagination parts={{ root: { count: 120, pageSize: 10 } }} />
            </Case>
            <Case name="middle-page">
              <Pagination parts={{ root: { count: 120, pageSize: 10, defaultPage: 6 } }} />
            </Case>
            <Case name="last-page">
              <Pagination parts={{ root: { count: 120, pageSize: 10, defaultPage: 12 } }} />
            </Case>
            <Case name="few-pages">
              <Pagination parts={{ root: { count: 30, pageSize: 10 } }} />
            </Case>
            <Case name="single-page">
              <Pagination parts={{ root: { count: 5, pageSize: 10 } }} />
            </Case>
            <Case name="wide-siblings">
              <Pagination
                parts={{ root: { count: 300, pageSize: 10, defaultPage: 15, siblingCount: 2 } }}
              />
            </Case>
            <Case name="custom-icons">
              <Pagination
                prevIcon={icons.prev}
                nextIcon={icons.arrow}
                ellipsisIcon={icons.more}
                parts={{ root: { count: 120, pageSize: 10, defaultPage: 6 } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
