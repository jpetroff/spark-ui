import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { RatingGroup } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/RatingGroup',
  component: RatingGroup,
  args: {
    label: 'Rate this recipe',
    icon: icons.star,
    parts: { root: { count: 5, defaultValue: 3 } },
  },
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
  play: async ({ canvasElement }) => {
    const fill = canvasElement.querySelector('[data-part="item"][data-half] [data-layer="fill"]')!
    await expect(getComputedStyle(fill).visibility).toBe('visible')
    await expect(getComputedStyle(fill).clipPath).toBe('inset(0px 50% 0px 0px)')
  },
}
export const ReadOnly: Story = {
  args: { parts: { root: { count: 5, defaultValue: 4, readOnly: true } } },
}
export const Disabled: Story = {
  args: { parts: { root: { count: 5, defaultValue: 2, disabled: true } } },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
