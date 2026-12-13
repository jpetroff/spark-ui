import type { Meta, StoryObj } from '@storybook/react-vite'
import { Menu } from './react.tsx'
import { useState } from 'react'
import { expect } from 'storybook/test'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'
const items = [
  { value: 'edit', label: 'Edit' },
  { value: 'duplicate', label: 'Duplicate' },
  { value: 'delete', label: 'Delete', disabled: true },
]
const meta = {
  title: 'Components/Menu',
  component: Menu,
  args: { trigger: 'Document actions', items },
} satisfies Meta<typeof Menu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Open: Story = { args: { parts: { root: { defaultOpen: true } } } }
export const CustomizedWrapper: Story = {
  args: {
    parts: {
      root: { positioning: { placement: 'bottom-end' } },
      trigger: { title: 'Actions for this document' },
    },
  },
}
export const Selection: Story = {
  render: function Selection(args) {
    const [selection, setSelection] = useState('None')
    return (
      <div>
        <Menu {...args} parts={{ root: { onSelect: (details) => setSelection(details.value) } }} />
        <p role="status">Last action: {selection}</p>
      </div>
    )
  },
}

const iconItems = [
  { value: 'edit', label: 'Edit', icon: icons.pen },
  { value: 'duplicate', label: 'Duplicate', icon: icons.copy },
  { value: 'delete', label: 'Delete', icon: icons.trash, disabled: true },
]

/** Trigger and item icons share one column. */
export const WithIcons: Story = {
  args: { triggerIcon: icons.file, items: iconItems },
}

/** Without trigger text the trigger is square; aria-label names it. */
export const IconOnlyTrigger: Story = {
  args: {
    trigger: undefined,
    triggerIcon: icons.more,
    items: iconItems,
    parts: { trigger: { 'aria-label': 'Document actions' } },
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: 'Document actions' })
    const { width, height } = trigger.getBoundingClientRect()
    await expect(width).toBeCloseTo(height, 0)
  },
}

/** Items take a keyboard shortcut chip and a second description line. */
export const Shortcuts: Story = {
  args: {
    triggerIcon: icons.file,
    items: [
      { value: 'edit', label: 'Edit', icon: icons.pen, shortcut: '⌘E' },
      {
        value: 'duplicate',
        label: 'Duplicate',
        icon: icons.copy,
        shortcut: '⌘D',
        description: 'Creates a copy in this folder',
      },
      { value: 'delete', label: 'Delete', icon: icons.trash, shortcut: '⌫', disabled: true },
    ],
    parts: { root: { defaultOpen: true } },
  },
  play: async ({ canvas }) => {
    const item = canvas.getByRole('menuitem', { name: /duplicate/i })
    await expect(item.querySelector('kbd')).toHaveTextContent('⌘D')
  },
}

/** Items with `checked` become checkbox items with a leading checkbox mark. */
export const CheckboxItems: Story = {
  args: { trigger: 'View' },
  render: function CheckboxItems(args) {
    const [checked, setChecked] = useState<Record<string, boolean>>({ grid: true, rulers: false })
    return (
      <Menu
        {...args}
        items={[
          { value: 'grid', label: 'Show grid', icon: icons.grid, checked: checked.grid },
          { value: 'rulers', label: 'Show rulers', checked: checked.rulers, shortcut: '⌘R' },
          { value: 'reset', label: 'Reset view', icon: icons.reset },
        ]}
        onCheckedChange={(value, next) => setChecked((state) => ({ ...state, [value]: next }))}
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'View' }))
    const rulers = canvas.getByRole('menuitemcheckbox', { name: /show rulers/i })
    await expect(rulers).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(rulers)
    await userEvent.click(canvas.getByRole('button', { name: 'View' }))
    await expect(canvas.getByRole('menuitemcheckbox', { name: /show rulers/i })).toHaveAttribute(
      'aria-checked',
      'true',
    )
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
