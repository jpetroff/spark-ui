import { SegmentGroup } from '@spark/segment-group/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const items = [
  { value: 'starter', label: 'Starter' },
  { value: 'pro', label: 'Pro' },
  { value: 'enterprise', label: 'Enterprise', disabled: true },
]
const viewItems = [
  { value: 'list', label: 'List', icon: icons.list },
  { value: 'grid', label: 'Grid', icon: icons.grid },
  { value: 'board', label: 'Board', icon: icons.columns, disabled: true },
]
const iconOnly = viewItems.map((item) => ({ ...item, iconOnly: true }))
const orientations = ['horizontal', 'vertical'] as const

export default function SegmentGroupTest() {
  return (
    <TestPage>
      <Densities>
        {() =>
          orientations.map((orientation) => (
            <div key={orientation} style={{ display: 'contents' }}>
              <Case name={`${orientation}-empty`}>
                <SegmentGroup label="Plan" items={items} parts={{ root: { orientation } }} />
              </Case>
              <Case name={`${orientation}-selected`}>
                <SegmentGroup
                  label="Plan"
                  items={items}
                  parts={{ root: { orientation, defaultValue: 'starter' } }}
                />
              </Case>
              <Case name={`${orientation}-icons`}>
                <SegmentGroup
                  label="View"
                  items={viewItems}
                  parts={{ root: { orientation, defaultValue: 'list' } }}
                />
              </Case>
              <Case name={`${orientation}-icon-only`}>
                <SegmentGroup
                  label="View"
                  items={iconOnly}
                  parts={{ root: { orientation, defaultValue: 'grid' } }}
                />
              </Case>
              <Case name={`${orientation}-disabled`}>
                <SegmentGroup
                  label="Plan"
                  items={items}
                  parts={{ root: { orientation, disabled: true, defaultValue: 'starter' } }}
                />
              </Case>
            </div>
          ))
        }
      </Densities>
    </TestPage>
  )
}
