import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Slider } from './react.tsx'

const meta = {
  title: 'Components/Slider',
  component: Slider,
  args: { label: 'Volume', parts: { root: { defaultValue: [40] } } },
  decorators: [(Story) => <div style={{ inlineSize: '20rem' }}>{Story()}</div>],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole('slider')
    thumb.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(thumb).toHaveAttribute('aria-valuenow', '41')
  },
}
export const Range: Story = {
  args: {
    label: 'Price',
    thumbs: 2,
    parts: { root: { defaultValue: [20, 80], minStepsBetweenThumbs: 5 } },
  },
}
export const WithMarks: Story = {
  args: {
    label: 'Quality',
    marks: [
      { value: 0, label: 'Low' },
      { value: 50, label: 'Medium' },
      { value: 100, label: 'High' },
    ],
    parts: { root: { defaultValue: [50], step: 50 } },
  },
}
export const Vertical: Story = {
  args: { parts: { root: { defaultValue: [60], orientation: 'vertical' } } },
}
export const Disabled: Story = { args: { parts: { root: { defaultValue: [40], disabled: true } } } }
