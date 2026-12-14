import { SegmentGroup } from '@spark/segment-group/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Fieldset } from '@spark/fieldset/react.tsx'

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
                <Fieldset legend="Plan">
                  <SegmentGroup items={items} parts={{ root: { orientation } }} />
                </Fieldset>
              </Case>
              <Case name={`${orientation}-selected`}>
                <Fieldset legend="Plan">
                  <SegmentGroup
                    items={items}
                    parts={{ root: { orientation, defaultValue: 'starter' } }}
                  />
                </Fieldset>
              </Case>
              <Case name={`${orientation}-icons`}>
                <Fieldset legend="View">
                  <SegmentGroup
                    items={viewItems}
                    parts={{ root: { orientation, defaultValue: 'list' } }}
                  />
                </Fieldset>
              </Case>
              <Case name={`${orientation}-icon-only`}>
                <Fieldset legend="View">
                  <SegmentGroup
                    items={iconOnly}
                    parts={{ root: { orientation, defaultValue: 'grid' } }}
                  />
                </Fieldset>
              </Case>
              <Case name={`${orientation}-disabled`}>
                <Fieldset legend="Plan">
                  <SegmentGroup
                    items={items}
                    parts={{ root: { orientation, disabled: true, defaultValue: 'starter' } }}
                  />
                </Fieldset>
              </Case>
            </div>
          ))
        }
      </Densities>
    </TestPage>
  )
}
