import type { Meta, StoryObj } from '@storybook/react-vite'
import { NumberInput } from './react.tsx'
import { useState } from 'react'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Number Input',
  component: NumberInput,
  args: {
    label: 'Quantity',
    decrementIcon: icons.minus,
    incrementIcon: icons.plus,
    parts: { root: { defaultValue: '3', min: 0, max: 10 } },
  },
} satisfies Meta<typeof NumberInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Disabled: Story = { args: { parts: { root: { defaultValue: '3', disabled: true } } } }
export const ReadOnly: Story = { args: { parts: { root: { defaultValue: '3', readOnly: true } } } }
export const CustomizedWrapper: Story = {
  args: {
    label: 'Price',
    parts: {
      root: {
        defaultValue: '19.5',
        step: 0.5,
        min: 0,
        formatOptions: { style: 'currency', currency: 'EUR' },
      },
      input: { name: 'price' },
    },
  },
}
export const Controlled: Story = {
  render: function Controlled(args) {
    const [value, setValue] = useState('2')
    return (
      <NumberInput
        {...args}
        parts={{
          root: { value, min: 0, max: 10, onValueChange: (details) => setValue(details.value) },
        }}
      />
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
