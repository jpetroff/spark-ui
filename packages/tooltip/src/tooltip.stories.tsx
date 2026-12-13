import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Tooltip } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: {
    content: 'Copy to clipboard',
    children: 'Copy',
    parts: { root: { openDelay: 0, closeDelay: 0 } },
  },
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button', { name: 'Copy' }))
    await expect(await canvas.findByRole('tooltip')).toHaveTextContent('Copy to clipboard')
  },
}
export const Open: Story = { args: { parts: { root: { defaultOpen: true } } } }
export const NoArrow: Story = { args: { showArrow: false, parts: { root: { defaultOpen: true } } } }
export const Placement: Story = {
  args: { parts: { root: { defaultOpen: true, positioning: { placement: 'right' } } } },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
