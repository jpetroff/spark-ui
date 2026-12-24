import { Tabs } from '@spark/tabs/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const items = [
  { value: 'overview', label: 'Overview', content: 'Your project at a glance.' },
  { value: 'settings', label: 'Settings', content: 'Manage your project settings.' },
  { value: 'billing', label: 'Billing', content: 'Billing is unavailable.', disabled: true },
]
const iconItems = [
  { ...items[0]!, icon: icons.home },
  { ...items[1]!, icon: icons.cog },
  { ...items[2]!, icon: icons.creditCard },
]
const iconOnly = iconItems.map((item) => ({ ...item, iconOnly: true }))
const orientations = ['horizontal', 'vertical'] as const
const width = '26rem'

export default function TabsTest() {
  return (
    <TestPage>
      <Densities>
        {() =>
          orientations.map((orientation) => (
            <div key={orientation} style={{ display: 'contents' }}>
              <Case name={`${orientation}`} width={width}>
                <Tabs
                  label="Project settings"
                  items={items}
                  parts={{ root: { orientation, defaultValue: 'overview' } }}
                />
              </Case>
              <Case name={`${orientation}-second-selected`} width={width}>
                <Tabs
                  label="Project settings"
                  items={items}
                  parts={{ root: { orientation, defaultValue: 'settings' } }}
                />
              </Case>
              <Case name={`${orientation}-icons`} width={width}>
                <Tabs
                  label="Project settings"
                  items={iconItems}
                  parts={{ root: { orientation, defaultValue: 'overview' } }}
                />
              </Case>
              <Case name={`${orientation}-icon-only`} width={width}>
                <Tabs
                  label="Project settings"
                  items={iconOnly}
                  parts={{ root: { orientation, defaultValue: 'settings' } }}
                />
              </Case>
            </div>
          ))
        }
      </Densities>
    </TestPage>
  )
}
