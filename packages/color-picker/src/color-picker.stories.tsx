import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { ColorPicker, parseColor } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const swatches = ['#e11d48', '#f59e0b', '#10b981', '#2563eb', '#7c3aed', '#0f172a']

/** The control sits in a Field, which labels it. `label` is the story's Field label. */
type StoryArgs = ComponentProps<typeof ColorPicker> & { label: string }

const meta = {
  title: 'Components/ColorPicker',
  component: ColorPicker,
  render: ({ label, ...args }) => (
    <Field label={label}>
      <ColorPicker {...args} />
    </Field>
  ),
  args: {
    label: 'Brand color',
    swatches,
    parts: { root: { defaultValue: parseColor('#2563eb') } },
  },
  decorators: [(Story) => <div style={{ minBlockSize: '22rem' }}>{Story()}</div>],
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Brand color' }))
    const hue = await canvas.findByRole('slider', { name: 'hue' })
    await waitFor(() => expect(hue).toBeVisible())
  },
}
export const Open: Story = {
  args: { parts: { root: { defaultValue: parseColor('#10b981'), defaultOpen: true } } },
}
export const WithoutAlpha: Story = { args: { showAlpha: false } }
export const Disabled: Story = {
  args: { parts: { root: { defaultValue: parseColor('#2563eb'), disabled: true } } },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
