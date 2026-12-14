import { Listbox } from '@spark/listbox/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const items = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { value: 'team', label: 'Team' },
  { value: 'enterprise', label: 'Enterprise', disabled: true },
]
const iconItems = [
  { value: 'list', label: 'List', icon: icons.list },
  { value: 'grid', label: 'Grid', icon: icons.grid },
  { value: 'board', label: 'Board', icon: icons.columns, disabled: true },
]
const plans = [
  { value: 'free', label: 'Free', description: 'For personal projects' },
  { value: 'pro', label: 'Pro', description: 'Unlimited projects and history' },
  { value: 'team', label: 'Team', description: 'Shared workspaces and roles' },
]
const width = '16rem'

export default function ListboxTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty" width={width}>
              <Listbox label="Plan" items={items} />
            </Case>
            <Case name="selected" width={width}>
              <Listbox label="Plan" items={items} parts={{ root: { defaultValue: ['team'] } }} />
            </Case>
            <Case name="multiple" width={width}>
              <Listbox
                label="Plan"
                items={items}
                parts={{ root: { selectionMode: 'multiple', defaultValue: ['free', 'pro'] } }}
              />
            </Case>
            <Case name="disabled" width={width}>
              <Listbox
                label="Plan"
                items={items}
                parts={{ root: { disabled: true, defaultValue: ['pro'] } }}
              />
            </Case>
            <Case name="icons" width={width}>
              <Listbox
                label="View"
                items={iconItems}
                parts={{ root: { defaultValue: ['grid'] } }}
              />
            </Case>
            <Case name="description" width={width}>
              <Listbox label="Plan" items={plans} parts={{ root: { defaultValue: ['pro'] } }} />
            </Case>
            <Case name="checkbox-items" width={width}>
              <Listbox
                label="Plan"
                items={plans}
                itemControl="checkbox"
                parts={{ root: { selectionMode: 'multiple', defaultValue: ['free', 'team'] } }}
              />
            </Case>
            <Case name="custom-indicator" width={width}>
              <Listbox
                label="Plan"
                items={items}
                itemIndicator={icons.star}
                parts={{ root: { defaultValue: ['pro'] } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
