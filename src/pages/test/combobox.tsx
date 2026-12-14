import { Combobox } from '@spark/combobox/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const items = [
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy' },
  { value: 'es', label: 'Spain' },
  { value: 'pt', label: 'Portugal', disabled: true },
]
const iconItems = items.map((item) => ({ ...item, icon: icons.globe }))
const describedItems = [
  { value: 'fr', label: 'France', description: 'Paris · EUR', icon: icons.globe },
  { value: 'de', label: 'Germany', description: 'Berlin · EUR', icon: icons.globe },
  { value: 'ch', label: 'Switzerland', description: 'Bern · CHF', icon: icons.globe },
]
const width = '16rem'
const open = '16rem'

export default function ComboboxTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty" width={width}>
              <Combobox label="Country" items={items} />
            </Case>
            <Case name="placeholder" width={width}>
              <Combobox label="Country" items={items} placeholder="Search countries" />
            </Case>
            <Case name="selected" width={width}>
              <Combobox label="Country" items={items} parts={{ root: { defaultValue: ['it'] } }} />
            </Case>
            <Case name="multiple" width={width}>
              <Combobox
                label="Country"
                items={items}
                parts={{ root: { multiple: true, defaultValue: ['fr', 'es'] } }}
              />
            </Case>
            <Case name="invalid" width={width}>
              <Combobox label="Country" items={items} parts={{ root: { invalid: true } }} />
            </Case>
            <Case name="disabled" width={width}>
              <Combobox
                label="Country"
                items={items}
                parts={{ root: { disabled: true, defaultValue: ['de'] } }}
              />
            </Case>
            <Case name="read-only" width={width}>
              <Combobox
                label="Country"
                items={items}
                parts={{ root: { readOnly: true, defaultValue: ['de'] } }}
              />
            </Case>
            <Case name="icons" width={width}>
              <Combobox
                label="Country"
                items={iconItems}
                parts={{ root: { defaultValue: ['it'] } }}
              />
            </Case>
            <Case name="open" width={width} height={open}>
              <Combobox
                label="Country"
                items={items}
                parts={{
                  root: { defaultOpen: true, positioning: { flip: false }, defaultValue: ['de'] },
                }}
              />
            </Case>
            <Case name="open-icons" width={width} height={open}>
              <Combobox
                label="Country"
                items={iconItems}
                parts={{
                  root: { defaultOpen: true, positioning: { flip: false }, defaultValue: ['it'] },
                }}
              />
            </Case>
            <Case name="open-description" width={width} height={open}>
              <Combobox
                label="Country"
                items={describedItems}
                parts={{ root: { defaultOpen: true, positioning: { flip: false } } }}
              />
            </Case>
            <Case name="open-checkbox-items" width={width} height={open}>
              <Combobox
                label="Country"
                items={describedItems}
                itemControl="checkbox"
                parts={{
                  root: {
                    multiple: true,
                    defaultOpen: true,
                    positioning: { flip: false },
                    defaultValue: ['de'],
                  },
                }}
              />
            </Case>
            <Case name="open-empty-results" width={width} height="8rem">
              <Combobox
                label="Country"
                items={[]}
                emptyText="No countries found"
                parts={{ root: { defaultOpen: true, positioning: { flip: false } } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
