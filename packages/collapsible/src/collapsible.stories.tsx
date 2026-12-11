import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Collapsible } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'

const meta = {
  title: 'Components/Collapsible',
  component: Collapsible,
  args: {
    trigger: 'Advanced options',
    children: 'Retry failed jobs automatically and keep logs for 30 days.',
    indicator: icons.caret,
  },
} satisfies Meta<typeof Collapsible>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /advanced options/i })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(trigger)
    await expect(canvas.getByText(/retry failed jobs/i)).toBeVisible()
  },
}
export const Open: Story = { args: { parts: { root: { defaultOpen: true } } } }
export const Disabled: Story = {
  args: { parts: { root: { disabled: true } } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /advanced options/i })).toBeDisabled()
  },
}
