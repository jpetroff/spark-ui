import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { SegmentGroup } from './react.tsx'
import { Fieldset } from '@spark/fieldset/react.tsx'
import { useState } from 'react'
import { expect } from 'storybook/test'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'
const items = [
  { value: 'starter', label: 'Starter' },
  { value: 'pro', label: 'Pro' },
  { value: 'enterprise', label: 'Enterprise', disabled: true },
]
/** The group sits in a Fieldset, whose legend names it. `label` is the story's Fieldset legend. */
type StoryArgs = ComponentProps<typeof SegmentGroup> & { label: string }

const meta = {
  title: 'Components/Segment Group',
  component: SegmentGroup,
  render: ({ label, ...args }) => (
    <Fieldset legend={label}>
      <SegmentGroup {...args} />
    </Fieldset>
  ),
  args: { label: 'Plan', items, parts: { root: { defaultValue: 'starter' } } },
} satisfies Meta<StoryArgs>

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
    },
  },
}
export const Controlled: Story = {
  render: function Controlled({ label, ...args }) {
    const [value, setValue] = useState<string | null>('starter')
    return (
      <Fieldset legend={label}>
        <SegmentGroup
          {...args}
          parts={{ root: { value, onValueChange: (details) => setValue(details.value) } }}
        />
      </Fieldset>
    )
  },
}

const viewItems = [
  { value: 'list', label: 'List', icon: icons.list },
  { value: 'grid', label: 'Grid', icon: icons.grid },
  { value: 'board', label: 'Board', icon: icons.columns, disabled: true },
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

/** Vertical items are at least one row tall and fill the track's width. */
export const Vertical: Story = {
  args: {
    label: 'View',
    items: viewItems,
    parts: { root: { defaultValue: 'list', orientation: 'vertical' } },
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
