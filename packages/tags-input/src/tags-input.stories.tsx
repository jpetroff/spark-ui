import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { TagsInput } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/TagsInput',
  component: TagsInput,
  args: {
    label: 'Topics',
    deleteIcon: icons.close,
    parts: { root: { defaultValue: ['design', 'react'] } },
  },
  decorators: [(Story) => <div style={{ inlineSize: '22rem' }}>{Story()}</div>],
} satisfies Meta<typeof TagsInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText('Add tag'), 'svelte{Enter}')
    await expect(canvas.getByText('svelte')).toBeVisible()
  },
}
export const Empty: Story = { args: { parts: { root: {} } } }
export const MaxTags: Story = {
  args: { parts: { root: { defaultValue: ['one', 'two', 'three'], max: 3 } } },
}
export const Invalid: Story = {
  args: { parts: { root: { defaultValue: ['design'], invalid: true } } },
}
export const Disabled: Story = {
  args: { parts: { root: { defaultValue: ['design'], disabled: true } } },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
