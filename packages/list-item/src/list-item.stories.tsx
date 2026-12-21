import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type ComponentProps } from 'react'
import { expect, waitFor } from 'storybook/test'
import { Button } from '@spark/button/react.tsx'
import { Menu } from '@spark/menu/react.tsx'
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

// Fall below or above the trigger on narrow screens so the popup never covers the row label.
const menuPosition: ComponentProps<typeof Menu.Root>['positioning'] = {
  placement: 'right-start',
  flip: ['bottom-end', 'top-end'],
  gutter: 24,
}

// Background tabs can suspend the popup animation and the trigger's color transition.
function finishTransitions(element: HTMLElement) {
  for (const animation of element.getAnimations({ subtree: true })) animation.finish()
}

/** Each file owns its Menu. Its actions can change independently of the other files. */
function FileRow({ name, label = name }: { name: string; label?: React.ReactNode }) {
  const [favorite, setFavorite] = useState(false)
  const [archived, setArchived] = useState(false)
  return (
    <ListItem
      icon={archived ? icons.archive : icons.file}
      label={label}
      description={archived ? 'Archived' : undefined}
      endIcon={favorite && icons.star}
      actions={
        <Menu
          trigger={
            <Button
              variant="inline"
              backdrop
              icon={icons.more}
              aria-label={`Actions for ${name}`}
            />
          }
          items={[
            {
              value: 'favorite',
              label: favorite ? 'Remove from favorites' : 'Add to favorites',
              icon: favorite ? icons.star : icons.starOutline,
            },
            { value: 'archive', label: archived ? 'Restore' : 'Archive', icon: icons.archive },
          ]}
          parts={{
            root: {
              positioning: menuPosition,
              onSelect: ({ value }) => {
                if (value === 'favorite') setFavorite(!favorite)
                if (value === 'archive') setArchived(!archived)
              },
            },
          }}
        />
      }
    />
  )
}

/** A menu per row. The open trigger keeps its file highlighted while focus is in the popup. */
export const IndividualMenus: Story = {
  render: () => (
    <div style={frame}>
      <ListItem variant="header" label="Recent files" />
      {['Project brief', 'Release notes', 'Design review'].map((name) => (
        <FileRow key={name} name={name} />
      ))}
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Actions for Release notes' })
    const row = trigger.closest<HTMLElement>('[data-has-actions]')!
    const idle = getComputedStyle(row).backgroundColor
    await userEvent.click(trigger)
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'))
    await expect(getComputedStyle(row).backgroundColor).not.toBe(idle)
    // Only the active browser tab can exercise keyboard focus and Escape.
    if (trigger.ownerDocument.hasFocus()) {
      await waitFor(() => expect(canvas.getByRole('menu')).toHaveFocus())
      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(trigger).toHaveFocus())
      await expect(getComputedStyle(row).backgroundColor).toBe(idle)
      await userEvent.click(trigger)
    }
    await userEvent.click(await canvas.findByRole('menuitem', { name: 'Archive' }))
    await expect(canvas.getByText('Archived')).toBeVisible()
    await userEvent.click(trigger)
    const restore = await canvas.findByRole('menuitem', { name: 'Restore' })
    finishTransitions(row)
    await expect(restore).toBeVisible()
  },
}

/** A plain HTML list with independent primary buttons and file menus. */
export const StandaloneList: Story = {
  render: function StandaloneList() {
    const [current, setCurrent] = useState('Project brief')
    return (
      <div style={frame}>
        <ListItem variant="header" label="Documents" />
        <ul aria-label="Documents" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {['Project brief', 'Release notes', 'Design review'].map((name) => (
            <li key={name}>
              <FileRow
                name={name}
                label={
                  <button
                    type="button"
                    aria-current={current === name ? 'true' : undefined}
                    onClick={() => setCurrent(name)}
                    style={{
                      background: 'none',
                      border: 0,
                      padding: 0,
                      color: 'inherit',
                      font: 'inherit',
                      fontWeight: current === name ? 'var(--font-weight-title)' : undefined,
                      cursor: 'pointer',
                    }}
                  >
                    {name}
                  </button>
                }
              />
            </li>
          ))}
        </ul>
        <ListItem.Divider />
        <ListItem icon={icons.eye} label={current} description="Open document" />
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const current = canvas.getByRole('button', { name: 'Design review' })
    await userEvent.click(current)
    await userEvent.click(canvas.getByRole('button', { name: 'Actions for Release notes' }))
    await userEvent.click(await canvas.findByRole('menuitem', { name: 'Archive' }))
    await expect(canvas.getAllByRole('listitem')[1]).toHaveTextContent('Archived')
    await expect(current).toHaveAttribute('aria-current', 'true')
  },
}

/** One popup for the list. Each trigger's value identifies the folder whose access will change. */
export const SharedMenu: Story = {
  render: function SharedMenu() {
    const [access, setAccess] = useState<Record<string, string>>({
      Engineering: 'Can edit',
      Design: 'Can comment',
      Marketing: 'Can view',
    })
    return (
      <Menu.Root positioning={menuPosition}>
        <div style={frame}>
          <ListItem variant="header" label="Shared folders" />
          {Object.entries(access).map(([folder, permission]) => (
            <ListItem
              key={folder}
              icon={icons.folder}
              label={folder}
              description={permission}
              actions={
                <Menu.Trigger asChild value={folder}>
                  <Button
                    variant="inline"
                    backdrop
                    icon={icons.more}
                    aria-label={`Access for ${folder}`}
                  />
                </Menu.Trigger>
              }
            />
          ))}
        </div>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Context>
              {({ triggerValue }) =>
                triggerValue && (
                  <Menu.RadioItemGroup
                    value={access[triggerValue]}
                    onValueChange={({ value }) =>
                      setAccess((current) => ({ ...current, [triggerValue]: value }))
                    }
                  >
                    <Menu.ItemGroupLabel>Folder access</Menu.ItemGroupLabel>
                    {['Can edit', 'Can comment', 'Can view'].map((permission) => (
                      <Menu.RadioItem key={permission} value={permission} data-combo="block">
                        <span data-combo="mid">
                          <Menu.ItemText>{permission}</Menu.ItemText>
                        </span>
                        <span data-combo="trailing">
                          <Menu.ItemIndicator>{icons.check}</Menu.ItemIndicator>
                        </span>
                      </Menu.RadioItem>
                    ))}
                  </Menu.RadioItemGroup>
                )
              }
            </Menu.Context>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole('button', { name: 'Access for Engineering' })
    const second = canvas.getByRole('button', { name: 'Access for Design' })
    const fill = (button: HTMLElement) =>
      getComputedStyle(button.closest('[data-has-actions]')!).backgroundColor
    const plate = (button: HTMLElement) => getComputedStyle(button, '::before').backgroundColor
    const idle = fill(first)
    const unpressed = plate(first)
    await userEvent.click(first)
    const menu = await canvas.findByRole('menu')
    finishTransitions(menu)
    await expect(menu).toBeVisible()
    await expect(first).toHaveAttribute('aria-expanded', 'true')
    await expect(fill(first)).not.toBe(idle)
    await userEvent.click(second)
    await waitFor(() => expect(second).toHaveAttribute('aria-expanded', 'true'))
    await expect(first).toHaveAttribute('aria-expanded', 'false')
    await expect(fill(first)).toBe(idle)
    await expect(fill(second)).not.toBe(idle)
    finishTransitions(first)
    finishTransitions(second)
    await expect(plate(first)).toBe(unpressed)
    await expect(plate(second)).not.toBe(unpressed)
    await userEvent.click(canvas.getByRole('menuitemradio', { name: 'Can view' }))
    await expect(second.closest('[data-has-actions]')).toHaveTextContent('Can view')
    await expect(first.closest('[data-has-actions]')).toHaveTextContent('Can edit')
    await userEvent.click(second)
    await waitFor(() =>
      expect(canvas.getByRole('menuitemradio', { name: 'Can view' })).toHaveAttribute(
        'aria-checked',
        'true',
      ),
    )
  },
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
