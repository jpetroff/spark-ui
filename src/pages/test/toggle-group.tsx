import { ToggleGroup } from '@spark/toggle-group/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const items = [
  { value: 'list', label: 'List' },
  { value: 'grid', label: 'Grid' },
  { value: 'board', label: 'Board', disabled: true },
]
const iconItems = [
  { value: 'list', label: 'List', icon: icons.list },
  { value: 'grid', label: 'Grid', icon: icons.grid },
  { value: 'board', label: 'Board', icon: icons.columns },
]
const formatItems = [
  { value: 'bold', label: 'Bold', icon: icons.bold, iconOnly: true },
  { value: 'italic', label: 'Italic', icon: icons.italic, iconOnly: true },
  { value: 'underline', label: 'Underline', icon: icons.underline, iconOnly: true },
]
const orientations = ['horizontal', 'vertical'] as const

export default function ToggleGroupTest() {
  return (
    <TestPage>
      <Densities>
        {() =>
          orientations.map((orientation) => (
            <div key={orientation} style={{ display: 'contents' }}>
              <Case name={`${orientation}-empty`}>
                <ToggleGroup label="View" items={items} parts={{ root: { orientation } }} />
              </Case>
              <Case name={`${orientation}-selected`}>
                <ToggleGroup
                  label="View"
                  items={items}
                  parts={{ root: { orientation, defaultValue: ['list'] } }}
                />
              </Case>
              <Case name={`${orientation}-icons`}>
                <ToggleGroup
                  label="View"
                  items={iconItems}
                  parts={{ root: { orientation, defaultValue: ['grid'] } }}
                />
              </Case>
              <Case name={`${orientation}-icon-only-multiple`}>
                <ToggleGroup
                  label="Formatting"
                  items={formatItems}
                  parts={{
                    root: { orientation, multiple: true, defaultValue: ['bold', 'underline'] },
                  }}
                />
              </Case>
              <Case name={`${orientation}-disabled`}>
                <ToggleGroup
                  label="View"
                  items={items}
                  parts={{ root: { orientation, disabled: true, defaultValue: ['list'] } }}
                />
              </Case>
            </div>
          ))
        }
      </Densities>
    </TestPage>
  )
}
