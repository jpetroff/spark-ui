import { Select } from '@spark/select/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const items = [
  { value: 'react', label: 'React' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'vue', label: 'Vue', disabled: true },
]
const iconItems = [
  { value: 'react', label: 'React', icon: icons.atom },
  { value: 'svelte', label: 'Svelte', icon: icons.fire },
  { value: 'vue', label: 'Vue', icon: icons.leaf, disabled: true },
]
const describedItems = [
  { value: 'react', label: 'React', description: 'Component library by Meta', icon: icons.atom },
  { value: 'svelte', label: 'Svelte', description: 'Compiler-first framework', icon: icons.fire },
  { value: 'vue', label: 'Vue', description: 'Progressive framework', icon: icons.leaf },
]
const width = '16rem'
const height = '14rem'

export default function SelectTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty" width={width}>
              <Select label="Framework" items={items} />
            </Case>
            <Case name="placeholder" width={width}>
              <Select label="Framework" items={items} placeholder="Choose your framework" />
            </Case>
            <Case name="selected" width={width}>
              <Select
                label="Framework"
                items={items}
                parts={{ root: { defaultValue: ['react'] } }}
              />
            </Case>
            <Case name="multiple" width={width}>
              <Select
                label="Framework"
                items={items}
                parts={{ root: { multiple: true, defaultValue: ['react', 'svelte'] } }}
              />
            </Case>
            <Case name="icons" width={width}>
              <Select
                label="Framework"
                icon={icons.code}
                items={iconItems}
                parts={{ root: { defaultValue: ['react'] } }}
              />
            </Case>
            <Case name="invalid" width={width}>
              <Select label="Framework" items={items} parts={{ root: { invalid: true } }} />
            </Case>
            <Case name="read-only" width={width}>
              <Select
                label="Framework"
                items={items}
                parts={{ root: { readOnly: true, defaultValue: ['svelte'] } }}
              />
            </Case>
            <Case name="disabled" width={width}>
              <Select
                label="Framework"
                items={items}
                parts={{ root: { disabled: true, defaultValue: ['react'] } }}
              />
            </Case>
            <Case name="open" width={width} height={height}>
              <Select
                label="Framework"
                items={items}
                parts={{
                  root: {
                    defaultOpen: true,
                    positioning: { flip: false },
                    defaultValue: ['react'],
                  },
                }}
              />
            </Case>
            <Case name="open-icons" width={width} height={height}>
              <Select
                label="Framework"
                icon={icons.code}
                items={iconItems}
                parts={{
                  root: {
                    defaultOpen: true,
                    positioning: { flip: false },
                    defaultValue: ['svelte'],
                  },
                }}
              />
            </Case>
            <Case name="open-description" width={width} height={height}>
              <Select
                label="Framework"
                icon={icons.code}
                items={describedItems}
                parts={{ root: { defaultOpen: true, positioning: { flip: false } } }}
              />
            </Case>
            <Case name="open-checkbox-items" width={width} height={height}>
              <Select
                label="Framework"
                items={describedItems}
                itemControl="checkbox"
                parts={{
                  root: {
                    defaultOpen: true,
                    positioning: { flip: false },
                    multiple: true,
                    defaultValue: ['react'],
                  },
                }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
