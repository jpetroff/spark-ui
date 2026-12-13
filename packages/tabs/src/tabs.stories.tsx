import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs } from './react.tsx'
import { useState } from 'react'
import { expect } from 'storybook/test'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'
const items = [
  { value: 'overview', label: 'Overview', content: 'Your project at a glance.' },
  { value: 'settings', label: 'Settings', content: 'Manage your project settings.' },
  { value: 'billing', label: 'Billing', content: 'Billing is unavailable.', disabled: true },
]
const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: { label: 'Project settings', items, parts: { root: { defaultValue: 'overview' } } },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Vertical: Story = {
  args: { parts: { root: { defaultValue: 'overview', orientation: 'vertical' } } },
}
export const CustomizedWrapper: Story = {
  args: {
    parts: {
      root: { defaultValue: 'settings', activationMode: 'manual' },
      content: { style: { minHeight: 100 } },
    },
  },
}
export const Controlled: Story = {
  render: function Controlled(args) {
    const [value, setValue] = useState<string | null>('overview')
    return (
      <Tabs
        {...args}
        parts={{ root: { value, onValueChange: (details) => setValue(details.value) } }}
      />
    )
  },
}

const iconItems = [
  { ...items[0], icon: icons.home },
  { ...items[1], icon: icons.cog },
  { ...items[2], icon: icons.creditCard },
]

export const WithIcons: Story = { args: { items: iconItems } }

export const VerticalWithIcons: Story = {
  args: {
    items: iconItems,
    parts: { root: { defaultValue: 'overview', orientation: 'vertical' } },
  },
}

/** Icon-only tabs are square; the label stays as the accessible name and tooltip. */
export const IconOnly: Story = {
  args: { items: iconItems.map((item) => ({ ...item, iconOnly: true })) },
  play: async ({ canvas }) => {
    const tab = canvas.getByRole('tab', { name: 'Settings' })
    const { width, height } = tab.getBoundingClientRect()
    await expect(width).toBeCloseTo(height, 0)
    await expect(tab).toHaveAttribute('title', 'Settings')
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
