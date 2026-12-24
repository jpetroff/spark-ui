import { Combobox } from '@spark/combobox/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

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
              <Field label="Country">
                <Combobox items={items} />
              </Field>
            </Case>
            <Case name="placeholder" width={width}>
              <Field label="Country">
                <Combobox items={items} placeholder="Search countries" />
              </Field>
            </Case>
            <Case name="selected" width={width}>
              <Field label="Country">
                <Combobox items={items} parts={{ root: { defaultValue: ['it'] } }} />
              </Field>
            </Case>
            <Case name="multiple" width={width}>
              <Field label="Country">
                <Combobox
                  items={items}
                  parts={{ root: { multiple: true, defaultValue: ['fr', 'es'] } }}
                />
              </Field>
            </Case>
            <Case name="invalid" width={width}>
              <Field label="Country">
                <Combobox items={items} parts={{ root: { invalid: true } }} />
              </Field>
            </Case>
            <Case name="disabled" width={width}>
              <Field label="Country">
                <Combobox
                  items={items}
                  parts={{ root: { disabled: true, defaultValue: ['de'] } }}
                />
              </Field>
            </Case>
            <Case name="read-only" width={width}>
              <Field label="Country">
                <Combobox
                  items={items}
                  parts={{ root: { readOnly: true, defaultValue: ['de'] } }}
                />
              </Field>
            </Case>
            <Case name="icons" width={width}>
              <Field label="Country">
                <Combobox items={iconItems} parts={{ root: { defaultValue: ['it'] } }} />
              </Field>
            </Case>
            <Case name="open" width={width} height={open}>
              <Field label="Country">
                <Combobox
                  items={items}
                  parts={{
                    root: { defaultOpen: true, positioning: { flip: false }, defaultValue: ['de'] },
                  }}
                />
              </Field>
            </Case>
            <Case name="open-icons" width={width} height={open}>
              <Field label="Country">
                <Combobox
                  items={iconItems}
                  parts={{
                    root: { defaultOpen: true, positioning: { flip: false }, defaultValue: ['it'] },
                  }}
                />
              </Field>
            </Case>
            <Case name="open-description" width={width} height={open}>
              <Field label="Country">
                <Combobox
                  items={describedItems}
                  parts={{ root: { defaultOpen: true, positioning: { flip: false } } }}
                />
              </Field>
            </Case>
            <Case name="open-checkbox-items" width={width} height={open}>
              <Field label="Country">
                <Combobox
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
              </Field>
            </Case>
            <Case name="open-empty-results" width={width} height="8rem">
              <Field label="Country">
                <Combobox
                  items={[]}
                  emptyText="No countries found"
                  parts={{ root: { defaultOpen: true, positioning: { flip: false } } }}
                />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
