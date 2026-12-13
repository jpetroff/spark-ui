import type { Meta, StoryObj } from '@storybook/react-vite'
import { Marquee } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const items = ['Accessible', 'Editable source', 'React and Svelte', 'Themeable', 'Ark UI behavior']

const meta = {
  title: 'Components/Marquee',
  component: Marquee,
  args: { items, parts: { root: { autoFill: true, 'aria-label': 'Spark highlights' } } },
  decorators: [(Story) => <div style={{ inlineSize: '32rem' }}>{Story()}</div>],
} satisfies Meta<typeof Marquee>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Reverse: Story = { args: { parts: { root: { autoFill: true, reverse: true } } } }
export const PauseOnHover: Story = {
  args: { parts: { root: { autoFill: true, pauseOnInteraction: true } } },
}
export const Paused: Story = { args: { parts: { root: { autoFill: true, defaultPaused: true } } } }
export const Vertical: Story = {
  args: { edges: true, parts: { root: { autoFill: true, side: 'bottom' } } },
}
export const NoEdges: Story = { args: { edges: false } }

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
