import { Menu } from '@spark/menu/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const items = [
  { value: 'edit', label: 'Edit' },
  { value: 'duplicate', label: 'Duplicate' },
  { value: 'delete', label: 'Delete', disabled: true },
]
const iconItems = [
  { value: 'edit', label: 'Edit', icon: icons.pen },
  { value: 'duplicate', label: 'Duplicate', icon: icons.copy },
  { value: 'delete', label: 'Delete', icon: icons.trash, disabled: true },
]
const shortcutItems = [
  { value: 'edit', label: 'Edit', icon: icons.pen, shortcut: '⌘E' },
  {
    value: 'duplicate',
    label: 'Duplicate',
    icon: icons.copy,
    shortcut: '⌘D',
    description: 'Creates a copy in this folder',
  },
  { value: 'delete', label: 'Delete', icon: icons.trash, shortcut: '⌫', disabled: true },
]
const checkboxItems = [
  { value: 'grid', label: 'Show grid', icon: icons.grid, checked: true },
  { value: 'rulers', label: 'Show rulers', checked: false, shortcut: '⌘R' },
  { value: 'reset', label: 'Reset view', icon: icons.reset },
]
const rowActions = [
  { value: 'rename', label: 'Rename', icon: icons.pen, key: 'F2' },
  { value: 'remove', label: 'Remove from recent', icon: icons.close, key: 'Delete' },
]
const actionItems = [
  { value: 'report.pdf', label: 'report.pdf', icon: icons.file, actions: rowActions },
  {
    value: 'notes.md',
    label: 'notes.md',
    icon: icons.file,
    description: 'Edited 2 hours ago',
    actions: rowActions,
  },
  { value: 'clear', label: 'Clear recent files', icon: icons.trash },
]
const open = { root: { defaultOpen: true, positioning: { flip: false } } }
const width = '16rem'
const height = '14rem'

export default function MenuTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="closed">
              <Menu trigger="Document actions" items={items} />
            </Case>
            <Case name="trigger-icon">
              <Menu trigger="Document actions" triggerIcon={icons.file} items={iconItems} />
            </Case>
            <Case name="icon-only-trigger">
              <Menu
                triggerIcon={icons.more}
                items={iconItems}
                parts={{ trigger: { 'aria-label': 'Document actions' } }}
              />
            </Case>
            <Case name="disabled-trigger">
              <Menu
                trigger="Document actions"
                items={items}
                parts={{ trigger: { disabled: true } }}
              />
            </Case>
            <Case name="open" width={width} height={height}>
              <Menu trigger="Document actions" items={items} parts={open} />
            </Case>
            <Case name="open-icons" width={width} height={height}>
              <Menu
                trigger="Document actions"
                triggerIcon={icons.file}
                items={iconItems}
                parts={open}
              />
            </Case>
            <Case name="open-shortcuts" width={width} height={height}>
              <Menu
                trigger="Document actions"
                triggerIcon={icons.file}
                items={shortcutItems}
                parts={open}
              />
            </Case>
            <Case name="open-checkbox-items" width={width} height={height}>
              <Menu trigger="View" items={checkboxItems} parts={open} />
            </Case>
            <Case name="open-item-actions" width={width} height={height}>
              <Menu
                trigger="Recent files"
                triggerIcon={icons.folder}
                items={actionItems}
                parts={open}
              />
            </Case>
            <Case name="trigger-indicator">
              <Menu
                trigger="Document actions"
                triggerIcon={icons.file}
                indicator={icons.caret}
                items={iconItems}
              />
            </Case>
            <Case name="open-groups" width={width} height={height}>
              <Menu.Root defaultOpen positioning={{ flip: false }}>
                <Menu.Trigger data-combo="block">
                  <span data-combo="mid">
                    <span>View</span>
                  </span>
                </Menu.Trigger>
                <Menu.Positioner>
                  <Menu.Content>
                    <Menu.ItemGroup>
                      <Menu.ItemGroupLabel>File</Menu.ItemGroupLabel>
                      <Menu.Item value="rename" data-combo="block">
                        <span data-combo="mid">
                          <Menu.ItemText>Rename…</Menu.ItemText>
                        </span>
                      </Menu.Item>
                    </Menu.ItemGroup>
                    <Menu.Separator />
                    <Menu.RadioItemGroup value="comfortable">
                      <Menu.ItemGroupLabel>Density</Menu.ItemGroupLabel>
                      {['compact', 'comfortable'].map((density) => (
                        <Menu.RadioItem key={density} value={density} data-combo="block">
                          <span data-combo="mid">
                            <Menu.ItemText>{density}</Menu.ItemText>
                          </span>
                          <span data-combo="trailing">
                            <Menu.ItemIndicator>{icons.check}</Menu.ItemIndicator>
                          </span>
                        </Menu.RadioItem>
                      ))}
                    </Menu.RadioItemGroup>
                  </Menu.Content>
                </Menu.Positioner>
              </Menu.Root>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
