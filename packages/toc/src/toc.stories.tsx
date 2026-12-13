import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toc } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const sections = [
  { value: 'toc-install', label: 'Install', depth: 2 },
  { value: 'toc-usage', label: 'Usage', depth: 2 },
  { value: 'toc-props', label: 'Props', depth: 3 },
  { value: 'toc-styling', label: 'Styling', depth: 2 },
  { value: 'toc-a11y', label: 'Accessibility', depth: 2 },
]
const paragraph =
  'Spark distributes editable source. Copy a component, keep its behavior, and restyle it with tokens. '

const meta = {
  title: 'Components/Toc',
  component: Toc,
  args: {
    items: sections,
    children: sections.map((section) =>
      section.depth === 2 ? (
        <section key={section.value}>
          <h2 id={section.value}>{section.label}</h2>
          <p>{paragraph.repeat(4)}</p>
        </section>
      ) : (
        <section key={section.value}>
          <h3 id={section.value}>{section.label}</h3>
          <p>{paragraph.repeat(3)}</p>
        </section>
      ),
    ),
  },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Toc>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const CustomTitle: Story = { args: { title: 'Contents' } }

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
