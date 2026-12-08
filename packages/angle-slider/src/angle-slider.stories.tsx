import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { AngleSlider } from './react.tsx'

const meta = {
  title: 'Components/AngleSlider',
  component: AngleSlider,
  args: { label: 'Rotation', parts: { root: { defaultValue: 45 } } },
} satisfies Meta<typeof AngleSlider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole('slider')
    thumb.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '46')
  },
}
export const Stepped: Story = { args: { parts: { root: { defaultValue: 90, step: 15 } } } }
export const Disabled: Story = { args: { parts: { root: { defaultValue: 180, disabled: true } } } }
