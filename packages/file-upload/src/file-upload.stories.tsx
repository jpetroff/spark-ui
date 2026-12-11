import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { FileUpload } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'

const meta = {
  title: 'Components/FileUpload',
  component: FileUpload,
  args: { label: 'Attachments', deleteIcon: icons.trash, parts: { root: { maxFiles: 3 } } },
  decorators: [(Story) => <div style={{ inlineSize: '24rem' }}>{Story()}</div>],
} satisfies Meta<typeof FileUpload>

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
