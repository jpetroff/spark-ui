import type { Meta, StoryObj } from '@storybook/react-vite'
import { Menu } from './react.tsx'
import { Button } from '@spark/button/react.tsx'
import { useState, type ComponentProps } from 'react'
import { expect, waitFor, within } from 'storybook/test'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'
const items = [
  { value: 'edit', label: 'Edit' },
  { value: 'duplicate', label: 'Duplicate' },
  { value: 'delete', label: 'Delete', disabled: true },
]
const meta = {
  title: 'Components/Menu',
  component: Menu,
  args: { trigger: <Button variant="outline">Document actions</Button>, items },
} satisfies Meta<typeof Menu>

export default meta
type Story = StoryObj<typeof meta>

/**
 * The trigger is the Button you pass: Menu adds behavior and ARIA, never a look of its own.
 * The Button keeps its own pressed look while the menu is open.
 */
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Document actions' })
    await expect(trigger).toHaveClass('spark-button', 'spark-button-outline')
    await expect(trigger).toHaveAttribute('data-scope', 'menu')
    const closed = getComputedStyle(trigger).backgroundColor
    // Open from the keyboard: focus moves into the menu, so nothing hovers or presses the trigger.
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() => expect(canvas.getByRole('menu')).toHaveFocus())
    await waitFor(() => expect(getComputedStyle(trigger).backgroundColor).not.toBe(closed))
    await userEvent.keyboard('{Escape}')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
}

/** Text alone renders as plain text in a native button, with no button look. */
export const TextTrigger: Story = {
  args: { trigger: 'Document actions' },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Document actions' })
    await expect(trigger).not.toHaveClass('spark-button')
    await expect(trigger).toHaveClass('spark-text-trigger')
    await expect(getComputedStyle(trigger).backgroundColor).toBe('rgba(0, 0, 0, 0)')
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(getComputedStyle(trigger).backgroundColor).toBe('rgba(0, 0, 0, 0)')
  },
}

/** Your own component as the trigger: it spreads the props and ref it gets onto its button. */
function Chip({ style, ...props }: ComponentProps<'button'>) {
  return (
    <button
      type="button"
      {...props}
      style={{
        padding: '0.25rem 0.75rem',
        border: '1px dashed currentColor',
        borderRadius: 999,
        background: 'transparent',
        color: 'inherit',
        font: 'inherit',
        cursor: 'pointer',
        ...style,
      }}
    />
  )
}

export const CustomTrigger: Story = {
  args: { trigger: <Chip>Document actions</Chip> },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Document actions' })
    await expect(trigger).not.toHaveClass('spark-button')
    await expect(trigger.style.borderStyle).toBe('dashed')
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  },
}

export const Open: Story = { args: { parts: { root: { defaultOpen: true } } } }
export const CustomizedWrapper: Story = {
  args: {
    parts: {
      root: { positioning: { placement: 'bottom-end' } },
      trigger: { title: 'Actions for this document' },
    },
  },
}
export const Selection: Story = {
  render: function Selection(args) {
    const [selection, setSelection] = useState('None')
    return (
      <div>
        <Menu {...args} parts={{ root: { onSelect: (details) => setSelection(details.value) } }} />
        <p role="status">Last action: {selection}</p>
      </div>
    )
  },
}

const iconItems = [
  { value: 'edit', label: 'Edit', icon: icons.pen },
  { value: 'duplicate', label: 'Duplicate', icon: icons.copy },
  { value: 'delete', label: 'Delete', icon: icons.trash, disabled: true },
]

/** A Button icon and the item icons share one column. */
export const WithIcons: Story = {
  args: {
    trigger: (
      <Button variant="outline" icon={icons.file}>
        Document actions
      </Button>
    ),
    items: iconItems,
  },
}

/** Menu.Indicator in the Button's end icon turns while the menu is open. */
export const WithIndicator: Story = {
  args: {
    trigger: (
      <Button
        variant="outline"
        icon={icons.file}
        endIcon={<Menu.Indicator>{icons.caret}</Menu.Indicator>}
      >
        Document actions
      </Button>
    ),
    items: iconItems,
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Document actions' }))
    const indicator = canvas
      .getByRole('button', { name: 'Document actions' })
      .querySelector('[data-part="indicator"]')
    await expect(indicator).toHaveAttribute('data-state', 'open')
  },
}

/** Two buttons share the same format menu. Only the expanded button looks pressed and turns its caret. */
export const SharedTriggers: Story = {
  render: function SharedTriggers() {
    const [format, setFormat] = useState<Record<string, string>>({})
    return (
      <Menu.Root>
        <div style={{ display: 'flex', gap: 'var(--space-content-gap)' }}>
          {['Report', 'Summary'].map((document) => (
            <Menu.Trigger asChild key={document} value={document}>
              <Button variant="outline" endIcon={<Menu.Indicator>{icons.caret}</Menu.Indicator>}>
                {document}
                {format[document] && `.${format[document]}`}
              </Button>
            </Menu.Trigger>
          ))}
        </div>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Context>
              {({ triggerValue }) =>
                ['pdf', 'csv'].map((extension) => (
                  <Menu.Item
                    key={extension}
                    value={extension}
                    data-combo="block"
                    onSelect={() => {
                      if (triggerValue)
                        setFormat((current) => ({ ...current, [triggerValue]: extension }))
                    }}
                  >
                    <span data-combo="mid">
                      <Menu.ItemText>{extension.toUpperCase()}</Menu.ItemText>
                    </span>
                  </Menu.Item>
                ))
              }
            </Menu.Context>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const report = canvas.getByRole('button', { name: 'Report' })
    const summary = canvas.getByRole('button', { name: 'Summary' })
    const rotation = (button: HTMLElement) =>
      getComputedStyle(button.querySelector('[data-part="indicator"]')!).rotate
    const idle = getComputedStyle(summary).backgroundColor
    await userEvent.click(report)
    await waitFor(() => expect(report).toHaveAttribute('aria-expanded', 'true'))
    // An embedded preview can pause CSS transitions while its tab is in the background.
    for (const button of [report, summary]) {
      for (const animation of button.getAnimations({ subtree: true })) animation.finish()
    }
    await expect(rotation(report)).toBe('180deg')
    await expect(rotation(summary)).toBe('none')
    await expect(getComputedStyle(report).backgroundColor).not.toBe(idle)
    await expect(getComputedStyle(summary).backgroundColor).toBe(idle)
    await userEvent.click(canvas.getByRole('menuitem', { name: 'PDF' }))
    await expect(report).toHaveTextContent('Report.pdf')
    await expect(summary).toHaveTextContent('Summary')
  },
}

/** An icon-only Button is square; aria-label names it. */
export const IconOnlyTrigger: Story = {
  args: {
    trigger: <Button variant="ghost" icon={icons.more} aria-label="Document actions" />,
    items: iconItems,
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: 'Document actions' })
    const { width, height } = trigger.getBoundingClientRect()
    await expect(width).toBeCloseTo(height, 0)
  },
}

/** Items take a keyboard shortcut chip and a second description line. */
export const Shortcuts: Story = {
  args: {
    trigger: (
      <Button variant="outline" icon={icons.file}>
        Document actions
      </Button>
    ),
    items: [
      { value: 'edit', label: 'Edit', icon: icons.pen, shortcut: '⌘E' },
      {
        value: 'duplicate',
        label: 'Duplicate',
        icon: icons.copy,
        shortcut: '⌘D',
        description: 'Creates a copy in this folder',
      },
      { value: 'delete', label: 'Delete', icon: icons.trash, shortcut: '⌫', disabled: true },
    ],
    parts: { root: { defaultOpen: true } },
  },
  play: async ({ canvas }) => {
    const item = canvas.getByRole('menuitem', { name: /duplicate/i })
    await expect(item.querySelector('kbd')).toHaveTextContent('⌘D')
  },
}

/** Items with `checked` become checkbox items with a leading checkbox mark. */
export const CheckboxItems: Story = {
  args: { trigger: <Button variant="secondary">View</Button> },
  render: function CheckboxItems(args) {
    const [checked, setChecked] = useState<Record<string, boolean>>({ grid: true, rulers: false })
    return (
      <Menu
        {...args}
        items={[
          { value: 'grid', label: 'Show grid', icon: icons.grid, checked: checked.grid },
          { value: 'rulers', label: 'Show rulers', checked: checked.rulers, shortcut: '⌘R' },
          { value: 'reset', label: 'Reset view', icon: icons.reset },
        ]}
        onCheckedChange={(value, next) => setChecked((state) => ({ ...state, [value]: next }))}
      />
    )
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'View' }))
    const rulers = canvas.getByRole('menuitemcheckbox', { name: /show rulers/i })
    await expect(rulers).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(rulers)
    await userEvent.click(canvas.getByRole('button', { name: 'View' }))
    await expect(canvas.getByRole('menuitemcheckbox', { name: /show rulers/i })).toHaveAttribute(
      'aria-checked',
      'true',
    )
  },
}

/**
 * Rows take secondary `actions`: inline icon Buttons at the end of the row that never change
 * its height. A menu row is one menuitem, so the buttons are pointer targets; an action's
 * `key` runs it on the highlighted row and is announced through aria-keyshortcuts. Running an
 * action does not select the row or close the menu.
 */
export const WithItemActions: Story = {
  args: {
    trigger: (
      <Button variant="outline" icon={icons.folder}>
        Recent files
      </Button>
    ),
    items: [
      {
        value: 'report.pdf',
        label: 'report.pdf',
        icon: icons.file,
        actions: [
          { value: 'rename', label: 'Rename', icon: icons.pen, key: 'F2' },
          { value: 'remove', label: 'Remove from recent', icon: icons.close, key: 'Delete' },
        ],
      },
      {
        value: 'notes.md',
        label: 'notes.md',
        icon: icons.file,
        description: 'Edited 2 hours ago',
        actions: [
          { value: 'rename', label: 'Rename', icon: icons.pen, key: 'F2' },
          { value: 'remove', label: 'Remove from recent', icon: icons.close, key: 'Delete' },
        ],
      },
      { value: 'clear', label: 'Clear recent files', icon: icons.trash },
    ],
  },
  render: function WithItemActions(args) {
    const [log, setLog] = useState('None')
    return (
      <div>
        <Menu
          {...args}
          onAction={(item, action) => setLog(`${action} ${item}`)}
          parts={{ root: { onSelect: (details) => setLog(`open ${details.value}`) } }}
        />
        <p role="status">Last action: {log}</p>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const body = within(document.body)
    await userEvent.click(canvas.getByRole('button', { name: 'Recent files' }))
    const report = await body.findByRole('menuitem', { name: /report\.pdf/ })
    await waitFor(() => expect(report).toBeVisible())
    const plain = body.getByRole('menuitem', { name: 'Clear recent files' })
    await expect(report).toHaveAttribute('aria-keyshortcuts', 'F2 Delete')
    // The inline actions leave the row exactly as tall as a row without them.
    await expect(report.getBoundingClientRect().height).toBeCloseTo(
      plain.getBoundingClientRect().height,
      0,
    )
    const remove = report.querySelector<HTMLButtonElement>('[aria-label="Remove from recent"]')!
    await userEvent.click(remove)
    await expect(canvas.getByRole('status')).toHaveTextContent('remove report.pdf')
    await expect(report).toBeVisible()
    // Keyboard: highlight the second row and press its action key.
    await userEvent.keyboard('{ArrowDown}')
    await expect(body.getByRole('menuitem', { name: /notes\.md/ })).toHaveAttribute(
      'data-highlighted',
    )
    await userEvent.keyboard('{F2}')
    await expect(canvas.getByRole('status')).toHaveTextContent('rename notes.md')
    // Selecting the row itself still works.
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByRole('status')).toHaveTextContent('open notes.md')
  },
}

/** Group adjacent actions and separate a destructive action within its group. */
export const Grouped: Story = {
  args: {
    items: [
      { value: 'rename', label: 'Rename', group: 'Document' },
      { value: 'duplicate', label: 'Duplicate', group: 'Document' },
      { value: 'archive', label: 'Archive', group: 'Organize' },
      { value: 'delete', label: 'Move to trash', group: 'Organize', dividerBefore: true },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Document actions' })
    trigger.focus()
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(canvas.getByRole('group', { name: 'Document' })).toBeVisible())
    await expect(canvas.getAllByRole('menuitem')).toHaveLength(4)
    await expect(canvas.getAllByRole('separator')).toHaveLength(2)
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    await expect(canvas.getByRole('menuitem', { name: 'Archive' })).toHaveAttribute(
      'data-highlighted',
    )
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('menuitem', { name: 'Move to trash' })).toHaveAttribute(
      'data-highlighted',
    )
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
