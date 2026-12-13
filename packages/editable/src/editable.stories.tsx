import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Editable } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Editable',
  component: Editable,
  args: {
    label: 'Project name',
    parts: { root: { defaultValue: 'Spark UI', placeholder: 'Untitled' } },
  },
  decorators: [(Story) => <div style={{ inlineSize: '22rem' }}>{Story()}</div>],
} satisfies Meta<typeof Editable>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Edit' }))
    const input = canvas.getByRole('textbox')
    await userEvent.clear(input)
    await userEvent.type(input, 'Spark design system')
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(canvas.getByText('Spark design system')).toBeVisible()
  },
}
export const Empty: Story = { args: { parts: { root: { placeholder: 'Untitled project' } } } }
export const Editing: Story = {
  args: { parts: { root: { defaultValue: 'Spark UI', defaultEdit: true } } },
}
export const Disabled: Story = {
  args: { parts: { root: { defaultValue: 'Spark UI', disabled: true } } },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
