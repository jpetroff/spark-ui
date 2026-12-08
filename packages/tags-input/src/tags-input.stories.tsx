import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { TagsInput } from './react.tsx'
import { icons } from '@/icons.tsx'

const meta = {
  title: 'Components/TagsInput',
  component: TagsInput,
  args: { label: 'Topics', parts: { root: { defaultValue: ['design', 'react'] } } },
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
/** Replace the delete glyph with an icon (Line Awesome is Storybook-only). */
export const IconDelete: Story = { args: { deleteIcon: icons.close } }
