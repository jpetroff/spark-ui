import { useState, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Button } from '@spark/button/react.tsx'
import { Menu } from '@spark/menu/react.tsx'
import { Listbox } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const items = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { value: 'team', label: 'Team' },
  { value: 'enterprise', label: 'Enterprise', disabled: true },
]

/** The control sits in a Field, which labels it. `label` is the story's Field label. */
type StoryArgs = ComponentProps<typeof Listbox> & { label: string }

const meta = {
  title: 'Components/Listbox',
  component: Listbox,
  render: ({ label, ...args }) => (
    <Field label={label}>
      <Listbox {...args} />
    </Field>
  ),
  args: { label: 'Plan', items },
  decorators: [(Story) => <div style={{ inlineSize: '16rem' }}>{Story()}</div>],
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const pro = canvas.getByRole('option', { name: /pro/i })
    await userEvent.click(pro)
    await expect(pro).toHaveAttribute('aria-selected', 'true')
  },
}

/** The menu acts on the current selection. Its trigger stays outside the options. */
export const SelectionMenu: Story = {
  args: {
    label: 'Folders',
    items: [
      { value: 'Design', label: 'Design', icon: icons.folder },
      { value: 'Engineering', label: 'Engineering', icon: icons.folder },
      { value: 'Marketing', label: 'Marketing', icon: icons.folder },
    ],
  },
  render: function SelectionMenu({ label, items }) {
    const [selected, setSelected] = useState(items[0].value)
    const [access, setAccess] = useState<Record<string, string>>({})
    return (
      <Field
        label={label}
        labelEnd={
          <Menu
            trigger={
              <Button
                variant="inline"
                backdrop
                icon={icons.more}
                aria-label={`Access for ${selected}`}
              />
            }
            items={['Can view', 'Can edit'].map((value) => ({ value, label: value }))}
            parts={{
              root: {
                positioning: { placement: 'right-start', flip: ['bottom-end'], gutter: 12 },
                onSelect: ({ value }) => setAccess({ ...access, [selected]: value }),
              },
            }}
          />
        }
      >
        <Listbox
          items={items.map((item) => ({
            ...item,
            label: `${item.label} · ${access[item.value] ?? 'Can view'}`,
          }))}
          parts={{
            root: { value: [selected], onValueChange: ({ value }) => setSelected(value[0]) },
          }}
        />
      </Field>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const folder = canvas.getByRole('option', { name: /Engineering/ })
    await userEvent.click(folder)
    await userEvent.click(await canvas.findByRole('button', { name: 'Access for Engineering' }))
    await userEvent.click(await canvas.findByRole('menuitem', { name: 'Can edit' }))
    await expect(folder).toHaveTextContent('Can edit')
    await expect(folder).toHaveAttribute('aria-selected', 'true')
    await expect(canvas.getByRole('option', { name: /Design/ })).toHaveTextContent('Can view')
  },
}

export const Selected: Story = { args: { parts: { root: { defaultValue: ['team'] } } } }
export const Multiple: Story = {
  args: { parts: { root: { selectionMode: 'multiple', defaultValue: ['free', 'pro'] } } },
}
export const Disabled: Story = { args: { parts: { root: { disabled: true } } } }
export const WithIcons: Story = {
  args: {
    items: [
      { value: 'list', label: 'List', icon: icons.list },
      { value: 'grid', label: 'Grid', icon: icons.grid },
      { value: 'board', label: 'Board', icon: icons.columns },
    ],
    parts: { root: { defaultValue: ['grid'] } },
  },
}

const plans = [
  { value: 'free', label: 'Free', description: 'For personal projects' },
  { value: 'pro', label: 'Pro', description: 'Unlimited projects and history' },
  { value: 'team', label: 'Team', description: 'Shared workspaces and roles' },
]

/** Options are data-combo rows with a second description line. */
export const WithDescription: Story = {
  args: { items: plans, parts: { root: { defaultValue: ['pro'] } } },
}

/** itemControl="checkbox" suits multiple selection: a leading mark follows each option. */
export const CheckboxItems: Story = {
  args: {
    items: plans,
    itemControl: 'checkbox',
    parts: { root: { selectionMode: 'multiple', defaultValue: ['free'] } },
  },
  play: async ({ canvas, userEvent }) => {
    const team = canvas.getByRole('option', { name: /team/i })
    await userEvent.click(team)
    await expect(team).toHaveAttribute('aria-selected', 'true')
    await expect(
      getComputedStyle(team.querySelector('[data-slot="checkmark"] [data-mark="check"]')!)
        .visibility,
    ).toBe('visible')
  },
}

/** Headers align to the start of the row, including when a checkbox leads the row. */
export const Grouped: Story = {
  args: {
    label: 'Folders',
    itemControl: 'checkbox',
    items: [
      { value: 'inbox', label: 'Inbox', group: 'Mail' },
      { value: 'sent', label: 'Sent', group: 'Mail' },
      { value: 'later', label: 'Read later', group: 'Labels' },
      { value: 'travel', label: 'Travel', group: 'Labels' },
    ],
    parts: { root: { selectionMode: 'multiple', defaultValue: ['inbox'] } },
  },
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole('group', { name: 'Mail' })
    const label = canvas.getByText('Mail')
    const text = label.ownerDocument.createRange()
    text.selectNodeContents(label)
    const check = group.querySelector('[data-slot="checkmark"]')!
    await expect(text.getBoundingClientRect().left).toBeCloseTo(
      check.getBoundingClientRect().left,
      1,
    )
    const option = canvas.getByRole('option', { name: 'Travel' })
    await userEvent.click(option)
    await expect(option).toHaveAttribute('aria-selected', 'true')
    await expect(canvas.getByRole('option', { name: 'Inbox' })).toHaveAttribute(
      'aria-selected',
      'true',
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
