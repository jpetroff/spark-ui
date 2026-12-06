import type { Meta, StoryObj } from '@storybook/react-vite'
import { SegmentGroup } from './react.tsx'
import { useState } from 'react'
import { expect } from 'storybook/test'
const items = [
  { value: 'starter', label: 'Starter' },
  { value: 'pro', label: 'Pro' },
  { value: 'enterprise', label: 'Enterprise', disabled: true },
]
const meta = {
  title: 'Components/Segment Group',
  component: SegmentGroup,
  args: { label: 'Plan', items, parts: { root: { defaultValue: 'starter' } } },
} satisfies Meta<typeof SegmentGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Disabled: Story = {
  args: { parts: { root: { disabled: true, defaultValue: 'starter' } } },
}
export const CustomizedWrapper: Story = {
  args: {
    parts: {
      root: { defaultValue: 'pro', name: 'plan', orientation: 'horizontal' },
      label: { title: 'Choose a plan' },
    },
  },
}
export const Controlled: Story = {
  render: function Controlled(args) {
    const [value, setValue] = useState<string | null>('starter')
    return (
      <SegmentGroup
        {...args}
        parts={{ root: { value, onValueChange: (details) => setValue(details.value) } }}
      />
    )
  },
}

/* Line Awesome is loaded for Storybook and the playground only; any SVG or icon font works. */
const viewItems = [
  { value: 'list', label: 'List', icon: <i className="las la-list" /> },
  { value: 'grid', label: 'Grid', icon: <i className="las la-th-large" /> },
  { value: 'board', label: 'Board', icon: <i className="las la-columns" />, disabled: true },
]

export const WithIcons: Story = {
  args: { label: 'View', items: viewItems, parts: { root: { defaultValue: 'list' } } },
}

/** Icon-only segments are square; the label stays as the radio's accessible name. */
export const IconOnly: Story = {
  args: {
    label: 'View',
    items: viewItems.map((item) => ({ ...item, iconOnly: true })),
    parts: { root: { defaultValue: 'list', orientation: 'horizontal' } },
  },
  play: async ({ canvas, userEvent }) => {
    const grid = canvas.getByRole('radio', { name: 'Grid' })
    const item = grid.closest('[data-part="item"]')!
    const { width, height } = item.getBoundingClientRect()
    await expect(width).toBeCloseTo(height, 0)
    await userEvent.click(item)
    await expect(grid).toBeChecked()
  },
}
