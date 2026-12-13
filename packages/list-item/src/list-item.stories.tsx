import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { ListItem } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

/** A row needs a width to clip against; hosts such as Menu.Content give it one. */
const frame = { inlineSize: '18rem' }

const meta = {
  title: 'Components/ListItem',
  component: ListItem,
  args: { label: 'Open file' },
  decorators: [
    (Story) => (
      <div style={frame}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ListItem>

export default meta
type Story = StoryObj<typeof meta>

/** Reads a density token in pixels from the element where it applies. */
function token(element: Element, name: string) {
  const value = getComputedStyle(element).getPropertyValue(name).trim()
  const rem = parseFloat(getComputedStyle(element.ownerDocument.documentElement).fontSize)
  return value.endsWith('rem') ? parseFloat(value) * rem : parseFloat(value)
}

const part = (root: Element, name: string) =>
  root.querySelector(`.spark-list-item-${name}`) as HTMLElement

export const LabelOnly: Story = {
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.spark-list-item')!
    // One line: (row - line) / 2 above and below makes the row exactly --size-row-min.
    await expect(root.getBoundingClientRect().height).toBeCloseTo(token(root, '--size-row-min'), 0)
  },
}

export const IconAndLabel: Story = { args: { icon: icons.file } }

export const LeadingAndTrailingIcons: Story = {
  args: { icon: icons.folder, label: 'Projects', endIcon: icons.branch },
}

/**
 * The description adds a second line. The row grows by that line and keeps the same top and
 * bottom padding, and the icon stays centered on the label line.
 */
export const WithDescription: Story = {
  args: {
    icon: icons.mail,
    label: 'Inbox',
    description: '12 unread messages',
  },
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.spark-list-item')!
    const rowMin = token(root, '--size-row-min')
    const line = token(root, '--line-height-control')
    const style = getComputedStyle(root)
    await expect(parseFloat(style.paddingTop)).toBeCloseTo((rowMin - line) / 2, 1)
    await expect(parseFloat(style.paddingBottom)).toBeCloseTo((rowMin - line) / 2, 1)
    await expect(root.getBoundingClientRect().height).toBeGreaterThan(rowMin)
    const icon = root.querySelector('[data-slot="icon"]')!.getBoundingClientRect()
    const label = part(root, 'label').getBoundingClientRect()
    await expect(icon.top + icon.height / 2).toBeCloseTo(label.top + label.height / 2, 0)
  },
}

/** Icon, label, kbd chip and a trailing icon. */
export const WithShortcut: Story = {
  args: { icon: icons.copy, label: 'Copy', shortcut: '⌘C', endIcon: icons.arrow },
}

/** Both lines clip with an ellipsis instead of wrapping. */
export const Truncated: Story = {
  args: {
    icon: icons.file,
    label: 'Quarterly planning notes for the design systems working group',
    description: 'Shared by the whole organization, last edited yesterday afternoon',
    shortcut: '⌘O',
  },
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.spark-list-item')!
    for (const name of ['label', 'description']) {
      const line = part(root, name)
      await expect(getComputedStyle(line).textOverflow).toBe('ellipsis')
      await expect(line.scrollWidth).toBeGreaterThan(line.clientWidth)
    }
  },
}

/**
 * A display-only checkbox mark in the icon column. `checked` sets a static state; inside a
 * Menu, Select, Combobox or Listbox item it follows the item's own state instead.
 */
export const Checkbox: Story = {
  render: () => (
    <div style={{ display: 'grid' }}>
      <ListItem checkbox checked={false} label="Unchecked" />
      <ListItem checkbox checked label="Checked" icon={icons.star} />
      <ListItem checkbox checked="indeterminate" label="Indeterminate" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const marks = [...canvasElement.querySelectorAll('.spark-list-item-checkbox')]
    const visible = (mark: Element, name: string) =>
      getComputedStyle(mark.querySelector(`[data-mark="${name}"]`)!).visibility
    await expect(visible(marks[0], 'check')).toBe('hidden')
    await expect(visible(marks[1], 'check')).toBe('visible')
    await expect(visible(marks[2], 'indeterminate')).toBe('visible')
    await expect(visible(marks[2], 'check')).toBe('hidden')
    // The mark takes the icon box, so it occupies the same column an icon would.
    const box = marks[0].getBoundingClientRect()
    await expect(box.width).toBeCloseTo(token(marks[0], '--size-icon'), 0)
  },
}

/** Disabled hosts mark the row with aria-disabled or data-disabled. */
export const Disabled: Story = {
  args: {
    icon: icons.trash,
    label: 'Delete',
    description: 'You do not have permission',
    shortcut: '⌫',
    'aria-disabled': 'true',
  },
}

/** sm, md (default) and lg profiles from data-spark-density, with one and two lines. */
export const Densities: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {(['sm', 'md', 'lg'] as const).map((density) => (
        <div key={density} data-spark-density={density} data-testid={density}>
          <ListItem icon={icons.cog} label={`Settings (${density})`} shortcut="⌘," />
          <ListItem
            checkbox
            checked
            icon={icons.bell}
            label="Notifications"
            description="Email and push"
          />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const density of ['sm', 'md', 'lg']) {
      const row = canvas.getByTestId(density).querySelector('.spark-list-item')!
      await expect(row.getBoundingClientRect().height).toBeCloseTo(token(row, '--size-row-min'), 0)
    }
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
