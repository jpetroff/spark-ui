import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioGroup } from './react.tsx'
import { Fieldset } from '@spark/fieldset/react.tsx'
import { useState } from 'react'
import { compositionStories } from '@/docs/composition.tsx'
const items = [
  { value: 'starter', label: 'Starter' },
  { value: 'pro', label: 'Pro' },
  { value: 'enterprise', label: 'Enterprise', disabled: true },
]
/** The group sits in a Fieldset, whose legend names it. `label` is the story's Fieldset legend. */
type StoryArgs = ComponentProps<typeof RadioGroup> & { label: string }

const meta = {
  title: 'Components/Radio Group',
  component: RadioGroup,
  render: ({ label, ...args }) => (
    <Fieldset legend={label}>
      <RadioGroup {...args} />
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
        <RadioGroup
          {...args}
          parts={{ root: { value, onValueChange: (details) => setValue(details.value) } }}
        />
      </Fieldset>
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
