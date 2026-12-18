import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Skeleton } from './react.tsx'
import { ListItem } from '@spark/list-item/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

/** Rows need a width to size their bars against. */
const frame = { inlineSize: '18rem' }

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  args: { count: 4, label: 'Loading files' },
  decorators: [
    (Story) => (
      <div style={frame}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

/** Reads a density token in pixels from the element where it applies. */
function token(element: Element, name: string) {
  const value = getComputedStyle(element).getPropertyValue(name).trim()
  const rem = parseFloat(getComputedStyle(element.ownerDocument.documentElement).fontSize)
  return value.endsWith('rem') ? parseFloat(value) * rem : parseFloat(value)
}

/**
 * Text rows: one bar each, in a cycle of widths so the column reads as text. Assistive
 * technology hears the status label once, not the shapes.
 */
export const Default: Story = {
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Loading files')
    const rows = canvasElement.querySelectorAll('[data-skeleton="item"]')
    await expect(rows).toHaveLength(4)
    // Each row is exactly one list row tall, like the ListItem it stands in for.
    const row = rows[0]
    await expect(row.getBoundingClientRect().height).toBeCloseTo(token(row, '--size-row-min'), 0)
    // Every placeholder runs the same shimmer keyframe and beat.
    const bars = [...canvasElement.querySelectorAll('[data-skeleton="bar"]')]
    const names = new Set(bars.map((bar) => getComputedStyle(bar).animationName))
    await expect(names.size).toBe(1)
  },
}

/** Rows with an icon placeholder, for lists whose real rows have icons. */
export const WithIcons: Story = { args: { icon: true } }

/**
 * Placeholder and loaded rows side by side: icon column, text start and row height match, so
 * nothing moves when the content arrives.
 */
export const MatchesListItem: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, inlineSize: '36rem' }}>
      <Skeleton {...args} icon count={3} />
      <div>
        <ListItem icon={icons.file} label="README.md" />
        <ListItem icon={icons.folder} label="src" />
        <ListItem icon={icons.file} label="package.json" />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const placeholder = canvasElement.querySelector('[data-skeleton="item"]')!
    const loaded = canvasElement.querySelector('.spark-list-item')!
    await expect(placeholder.getBoundingClientRect().height).toBeCloseTo(
      loaded.getBoundingClientRect().height,
      0,
    )
  },
}

/** Rows follow the density of their scope, like every other row. */
export const Densities: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 16 }}>
      {(['sm', 'default', 'lg'] as const).map((density) => (
        <div key={density} data-density={density}>
          <Skeleton {...args} icon count={2} label={`Loading ${density}`} />
        </div>
      ))}
    </div>
  ),
}

/**
 * The parts on their own, for placeholders of any shape: Bar is a line of text, Icon an icon
 * or avatar, Block a surface such as a chart or an image.
 */
export const Primitives: Story = {
  render: () => (
    <Skeleton.Root label="Loading profile" style={{ display: 'grid', gap: 12 }}>
      <span style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <Skeleton.Icon round size={40} />
        <span style={{ flex: 1 }}>
          <Skeleton.Bar width={45} />
          <Skeleton.Bar width={70} />
        </span>
      </span>
      <Skeleton.Block height={96} />
      <span style={{ display: 'flex', gap: 8 }}>
        <Skeleton.Icon />
        <Skeleton.Icon />
        <Skeleton.Icon />
      </span>
    </Skeleton.Root>
  ),
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
