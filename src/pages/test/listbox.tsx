import { Listbox } from '@spark/listbox/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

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
              <Field label="Plan">
                <Listbox items={items} />
              </Field>
            </Case>
            <Case name="selected" width={width}>
              <Field label="Plan">
                <Listbox items={items} parts={{ root: { defaultValue: ['team'] } }} />
              </Field>
            </Case>
            <Case name="multiple" width={width}>
              <Field label="Plan">
                <Listbox
                  items={items}
                  parts={{ root: { selectionMode: 'multiple', defaultValue: ['free', 'pro'] } }}
                />
              </Field>
            </Case>
            <Case name="disabled" width={width}>
              <Field label="Plan">
                <Listbox
                  items={items}
                  parts={{ root: { disabled: true, defaultValue: ['pro'] } }}
                />
              </Field>
            </Case>
            <Case name="icons" width={width}>
              <Field label="View">
                <Listbox items={iconItems} parts={{ root: { defaultValue: ['grid'] } }} />
              </Field>
            </Case>
            <Case name="description" width={width}>
              <Field label="Plan">
                <Listbox items={plans} parts={{ root: { defaultValue: ['pro'] } }} />
              </Field>
            </Case>
            <Case name="checkbox-items" width={width}>
              <Field label="Plan">
                <Listbox
                  items={plans}
                  itemControl="checkbox"
                  parts={{ root: { selectionMode: 'multiple', defaultValue: ['free', 'team'] } }}
                />
              </Field>
            </Case>
            <Case name="custom-indicator" width={width}>
              <Field label="Plan">
                <Listbox
                  items={items}
                  itemIndicator={icons.star}
                  parts={{ root: { defaultValue: ['pro'] } }}
                />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
