import type { Meta, StoryObj } from '@storybook/react-vite'
import { Splitter } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Splitter',
  component: Splitter,
  args: {
    panels: [
      { id: 'files', content: 'Files', size: 30, minSize: 15 },
      { id: 'editor', content: 'Editor', size: 70, minSize: 30 },
    ],
  },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Splitter>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ThreePanels: Story = {
  args: {
    panels: [
      { id: 'files', content: 'Files', size: 25 },
      { id: 'editor', content: 'Editor', size: 50 },
      { id: 'preview', content: 'Preview', size: 25 },
    ],
  },
}
export const Vertical: Story = {
  args: {
    panels: [
      { id: 'code', content: 'Code', size: 60 },
      { id: 'terminal', content: 'Terminal', size: 40 },
    ],
    parts: { root: { orientation: 'vertical', style: { blockSize: '20rem' } } },
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
