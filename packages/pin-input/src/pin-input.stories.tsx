import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { PinInput } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

/** The control sits in a Field, which labels it. `label` is the story's Field label. */
type StoryArgs = ComponentProps<typeof PinInput> & { label: string }

const meta = {
  title: 'Components/PinInput',
  component: PinInput,
  render: ({ label, ...args }) => (
    <Field label={label}>
      <PinInput {...args} />
    </Field>
  ),
  args: { label: 'Verification code' },
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const inputs = canvas.getAllByRole('textbox')
    await userEvent.click(inputs[0])
    await userEvent.keyboard('1234')
    await expect(inputs[3]).toHaveValue('4')
  },
}
export const SixDigits: Story = { args: { length: 6, parts: { root: { otp: true } } } }
export const Masked: Story = {
  args: { parts: { root: { mask: true, defaultValue: ['1', '2', '3', '4'] } } },
}
export const Invalid: Story = {
  args: { parts: { root: { invalid: true, defaultValue: ['9', '9'] } } },
}
export const Disabled: Story = { args: { parts: { root: { disabled: true } } } }

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
