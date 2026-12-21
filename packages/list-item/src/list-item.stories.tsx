import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { ListItem } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

/** A row needs a width to clip against. */
const frame = { inlineSize: '18rem' }

const meta = {
  title: 'Components/ListItem',
  component: ListItem,
  args: { label: 'Open file' },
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
    const root = canvasElement.querySelector('[data-combo~="block"]')!
    // One line: padding plus the transparent border edge makes the row exactly --size-row-min.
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
    const root = canvasElement.querySelector('[data-combo~="block"]')!
    const rowMin = token(root, '--size-row-min')
    const line = token(root, '--line-height-control')
    const edge = token(root, '--size-border')
    const style = getComputedStyle(root)
    await expect(parseFloat(style.paddingTop)).toBeCloseTo((rowMin - line) / 2 - edge, 1)
    await expect(parseFloat(style.paddingBottom)).toBeCloseTo((rowMin - line) / 2 - edge, 1)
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
  decorators: [
    (Story) => (
      <div style={frame}>
        <Story />
      </div>
    ),
  ],
  args: {
    icon: icons.file,
    label: 'Quarterly planning notes for the design systems working group',
    description: 'Shared by the whole organization, last edited yesterday afternoon',
    shortcut: '⌘O',
  },
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('[data-combo~="block"]')!
    for (const name of ['label', 'description']) {
      const line = part(root, name)
      await expect(getComputedStyle(line).textOverflow).toBe('ellipsis')
      await expect(line.scrollWidth).toBeGreaterThan(line.clientWidth)
    }
  },
}

/**
 * A display-only checkbox mark in the icon column. `checked` sets a static state; without it the
 * mark follows the data-state of the row it sits in.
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
    const marks = [...canvasElement.querySelectorAll('[data-slot="checkmark"]')]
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

/** Mark a disabled row with aria-disabled or data-disabled. */
export const Disabled: Story = {
  args: {
    icon: icons.trash,
    label: 'Delete',
    description: 'You do not have permission',
    shortcut: '⌫',
    'aria-disabled': 'true',
  },
}

/** sm, default and lg profiles from data-density, with one and two lines. */
export const Densities: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div data-layout="grid">
      {(['sm', 'default', 'lg'] as const).map((density) => (
        <div key={density} data-density={density} data-testid={density}>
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
    for (const density of ['sm', 'default', 'lg']) {
      const row = canvas.getByTestId(density).querySelector('[data-combo~="block"]')!
      await expect(row.getBoundingClientRect().height).toBeCloseTo(token(row, '--size-row-min'), 0)
    }
  },
}

export const Header: Story = {
  args: { variant: 'header', label: 'Shared folders' },
}

/** The divider is a sibling of the rows, so it never takes up a row or receives focus. */
export const Divider: Story = {
  render: () => (
    <div style={frame}>
      <ListItem icon={icons.copy} label="Duplicate" shortcut="⌘D" />
      <ListItem.Divider />
      <ListItem icon={icons.trash} label="Move to trash" />
    </div>
  ),
  play: async ({ canvas }) => {
    const rule = canvas.getByRole('separator')
    await expect(rule.tabIndex).toBe(-1)
    await expect(rule.getBoundingClientRect().height).toBeCloseTo(token(rule, '--size-border'), 0)
  },
}

/** Headers use the same text and icon columns as their rows, even in a nested section. */
export const Sections: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(15rem, 100%), 1fr))',
        gap: 'var(--space-section-gap)',
      }}
    >
      {['sm', 'default', 'lg'].map((density) => (
        <div key={density} data-density={density} data-testid={density}>
          <ListItem variant="header" label="Favorites" />
          <ListItem label="Project brief" shortcut="⌘1" />
          <ListItem label="Release notes" shortcut="⌘2" />
          <ListItem.Divider />
          <ListItem variant="header" icon={icons.folder} label="Shared folders" />
          <ListItem icon={icons.folder} label="Design" />
          <div style={{ paddingInlineStart: 'var(--space-tree-indent)' }}>
            <ListItem icon={icons.file} label="Typography" />
            <ListItem icon={icons.file} label="Icons" />
          </div>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const density of ['sm', 'default', 'lg']) {
      const section = canvas.getByTestId(density)
      const labels = [...section.querySelectorAll('.spark-list-item-label')]
      const edge = (i: number) => labels[i].getBoundingClientRect().left
      await expect(edge(0)).toBeCloseTo(edge(1), 1)
      await expect(edge(3)).toBeCloseTo(edge(4), 1)
      await expect(edge(5)).toBeGreaterThan(edge(4))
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
