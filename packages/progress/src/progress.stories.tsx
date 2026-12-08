import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Progress } from './react.tsx'

const meta = {
  title: 'Components/Progress',
  component: Progress,
  args: { label: 'Uploading report.pdf', parts: { root: { defaultValue: 40 } } },
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Linear: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '40')
    await expect(canvas.getByText('40%')).toBeVisible()
  },
}
export const Circular: Story = {
  args: { label: 'Storage used', type: 'circular', parts: { root: { defaultValue: 72 } } },
}
export const Indeterminate: Story = {
  args: { label: 'Preparing export', showValue: false, parts: { root: { defaultValue: null } } },
}
export const CircularIndeterminate: Story = {
  args: {
    label: 'Syncing',
    type: 'circular',
    showValue: false,
    parts: { root: { defaultValue: null } },
  },
}
export const Complete: Story = {
  args: { label: 'Upload complete', parts: { root: { defaultValue: 100 } } },
}
