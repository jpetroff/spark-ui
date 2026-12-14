import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { FileUpload } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

/** The control sits in a Field, which labels it. `label` is the story's Field label. */
type StoryArgs = ComponentProps<typeof FileUpload> & { label: string }

const meta = {
  title: 'Components/FileUpload',
  component: FileUpload,
  render: ({ label, ...args }) => (
    <Field label={label}>
      <FileUpload {...args} />
    </Field>
  ),
  args: { label: 'Attachments', deleteIcon: icons.trash, parts: { root: { maxFiles: 3 } } },
  decorators: [(Story) => <div style={{ inlineSize: '24rem' }}>{Story()}</div>],
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement, canvas, userEvent }) => {
    const input = canvasElement.querySelector<HTMLInputElement>('input[type="file"]')!
    await userEvent.upload(
      input,
      new File(['quarterly numbers'], 'report.csv', { type: 'text/csv' }),
    )
    await expect(await canvas.findByText('report.csv')).toBeVisible()
    const remove = canvas.getByRole('button', { name: 'Remove file' })
    await expect(remove.querySelector('svg')).not.toBeNull()
    await userEvent.click(remove)
    await expect(canvas.queryByText('report.csv')).toBeNull()
  },
}
export const ImagesOnly: Story = {
  args: {
    dropzoneText: 'Drop images here or',
    parts: { root: { accept: 'image/*', maxFiles: 5 } },
  },
}
export const Disabled: Story = { args: { parts: { root: { disabled: true } } } }

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
