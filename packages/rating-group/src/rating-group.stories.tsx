import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { RatingGroup } from './react.tsx'

const meta = {
  title: 'Components/RatingGroup',
  component: RatingGroup,
  args: { label: 'Rate this recipe', parts: { root: { count: 5, defaultValue: 3 } } },
} satisfies Meta<typeof RatingGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const stars = canvas.getAllByRole('radio')
    await userEvent.click(stars[3])
    await expect(stars[3]).toHaveAttribute('aria-checked', 'true')
  },
}
export const HalfStars: Story = {
  args: { parts: { root: { count: 5, defaultValue: 2.5, allowHalf: true } } },
}
export const ReadOnly: Story = {
  args: { parts: { root: { count: 5, defaultValue: 4, readOnly: true } } },
}
export const Disabled: Story = {
  args: { parts: { root: { count: 5, defaultValue: 2, disabled: true } } },
}
