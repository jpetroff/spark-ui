import type { Meta, StoryObj } from '@storybook/react-vite'
import { Menu } from './react.tsx'
import { useState } from 'react'
import { expect } from 'storybook/test'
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

/* Line Awesome is loaded for Storybook and the playground only; any SVG or icon font works. */
const iconItems = [
  { value: 'edit', label: 'Edit', icon: <i className="las la-pen" /> },
  { value: 'duplicate', label: 'Duplicate', icon: <i className="las la-copy" /> },
  { value: 'delete', label: 'Delete', icon: <i className="las la-trash" />, disabled: true },
]

/** Trigger and item icons share one column. */
export const WithIcons: Story = {
  args: { triggerIcon: <i className="las la-file" />, items: iconItems },
}

/** Without trigger text the trigger is square; aria-label names it. */
export const IconOnlyTrigger: Story = {
  args: {
    trigger: undefined,
    triggerIcon: <i className="las la-ellipsis-h" />,
    items: iconItems,
    parts: { trigger: { 'aria-label': 'Document actions' } },
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: 'Document actions' })
    const { width, height } = trigger.getBoundingClientRect()
    await expect(width).toBeCloseTo(height, 0)
  },
}
