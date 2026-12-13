import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { AngleSlider } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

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

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
