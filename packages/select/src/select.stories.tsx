import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Input } from '@spark/input/react.tsx'
import { useState } from 'react'
import { expect, fn, waitFor } from 'storybook/test'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'
import { useSimulatedLoad } from '@/docs/simulated-load.ts'
import { Button } from '@spark/button/react.tsx'
const items = [
  { value: 'react', label: 'React' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'vue', label: 'Vue', disabled: true },
]
/** The control sits in a Field, which labels it. `label` is the story's Field label. */
type StoryArgs = ComponentProps<typeof Select> & { label: string }

const meta = {
  title: 'Components/Select',
  component: Select,
  render: ({ label, ...args }) => (
    <Field label={label}>
      <Select {...args} />
    </Field>
  ),
  args: { label: 'Framework', items },
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Selected: Story = { args: { parts: { root: { defaultValue: ['react'] } } } }
export const Disabled: Story = { args: { parts: { root: { disabled: true } } } }
export const Multiple: Story = {
  args: { parts: { root: { multiple: true, defaultValue: ['react', 'svelte'] } } },
}
export const CustomizedWrapper: Story = {
  args: {
    placeholder: 'Choose your framework',
    parts: {
      root: { name: 'framework', positioning: { placement: 'bottom-end' } },
      trigger: { title: 'Choose a framework' },
    },
  },
}
export const Controlled: Story = {
  args: { onChange: fn() },
  render: function Controlled({ label, ...args }) {
    const [value, setValue] = useState('react')
    return (
      <Field label={label}>
        <Select
          {...args}
          value={value}
          onChange={(event) => {
            setValue(event.target.value)
            args.onChange?.(event)
          }}
        />
      </Field>
    )
  },
  play: async ({ canvas, userEvent, args }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Framework' })
    await expect(trigger).toHaveTextContent('React')
    await userEvent.click(trigger)
    await userEvent.click(await canvas.findByRole('option', { name: 'Svelte' }))
    await expect(trigger).toHaveTextContent('Svelte')
    await expect(args.onChange).toHaveBeenCalledTimes(1)
  },
}

export const ControlledMultiple: Story = {
  args: { parts: { root: { multiple: true } } },
  render: function ControlledMultiple({ label, ...args }) {
    const [value, setValue] = useState(['react'])
    return (
      <Field label={label}>
        <Select
          {...args}
          value={value}
          onChange={(event) => {
            setValue(Array.from(event.currentTarget.selectedOptions, (option) => option.value))
          }}
        />
      </Field>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Framework' })
    await userEvent.click(trigger)
    await userEvent.click(await canvas.findByRole('option', { name: 'Svelte' }))
    await expect(trigger).toHaveTextContent(/React.*Svelte/)
    await userEvent.keyboard('{Escape}')
  },
}

/**
 * Trigger and option icons share one column, as do the value and option text
 * (Tabler icons are Storybook-only).
 */
export const WithIcons: Story = {
  args: {
    icon: icons.code,
    items: [
      { value: 'react', label: 'React', icon: icons.atom },
      { value: 'svelte', label: 'Svelte', icon: icons.fire },
      { value: 'vue', label: 'Vue', icon: icons.leaf, disabled: true },
    ],
    parts: { root: { defaultValue: ['react'] } },
  },
  play: async ({ canvas, userEvent, canvasElement }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Framework' })
    await userEvent.click(trigger)
    const triggerIcon = trigger.querySelector('[data-slot="icon"]')!
    // Wait for the popup to be positioned before comparing the icon columns.
    await waitFor(() => {
      const optionIcon = canvasElement.ownerDocument.querySelector(
        '[data-scope="select"][data-part="item"][data-value="svelte"] [data-slot="icon"]',
      )
      expect(optionIcon).toBeVisible()
      // The positioner rounds the popup to whole pixels; the trigger may sit on a half pixel.
      const offset =
        optionIcon!.getBoundingClientRect().left - triggerIcon.getBoundingClientRect().left
      expect(Math.abs(offset)).toBeLessThanOrEqual(0.5)
    })
  },
}

/**
 * The caret sits in the end icon column of every field (--space-field-end, the end padding of
 * the field surface), so a Select lines up with an Input's end icon at each density.
 */
export const FieldAlignment: Story = {
  args: { parts: { root: { defaultValue: ['react'] } } },
  render: ({ label, ...args }) => (
    <div style={{ display: 'grid', gap: 16, inlineSize: '16rem' }}>
      {(['sm', 'default', 'lg'] as const).map((density) => (
        <div key={density} data-density={density} style={{ display: 'grid', gap: 8 }}>
          <Field label={`${label} (${density})`}>
            <Select {...args} />
          </Field>
          <Field label={`Search (${density})`}>
            <Input defaultValue="React" endIcon={icons.caret} />
          </Field>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const triggers = canvasElement.querySelectorAll<HTMLElement>(
      "[data-scope='select'][data-part='trigger']",
    )
    const controls = canvasElement.querySelectorAll<HTMLElement>('.spark-input-control')
    await expect(triggers).toHaveLength(3)
    await expect(controls).toHaveLength(3)
    for (const [index, trigger] of triggers.entries()) {
      const control = controls[index]!
      const caret = trigger.querySelector("[data-part='indicator'] svg")!
      const endIcon = control.querySelector("[data-slot='icon']")!
      await expect(getComputedStyle(trigger).paddingInlineEnd).toBe(
        getComputedStyle(control).paddingInlineEnd,
      )
      await expect(caret.getBoundingClientRect().right).toBeCloseTo(
        endIcon.getBoundingClientRect().right,
        0,
      )
      await expect(trigger.getBoundingClientRect().height).toBeCloseTo(
        control.getBoundingClientRect().height,
        0,
      )
    }
  },
}

const describedItems = [
  { value: 'react', label: 'React', description: 'Component library by Meta', icon: icons.atom },
  { value: 'svelte', label: 'Svelte', description: 'Compiler-first framework', icon: icons.fire },
  { value: 'vue', label: 'Vue', description: 'Progressive framework', icon: icons.leaf },
]

/** Options are data-combo rows: a second description line, clipped like the label. */
export const WithDescription: Story = {
  args: { icon: icons.code, items: describedItems, parts: { root: { defaultOpen: true } } },
  play: async ({ canvas }) => {
    const option = canvas.getByRole('option', { name: /svelte/i })
    await expect(option).toHaveAttribute('data-combo', 'block')
    // One-line trigger and two-line option: the trigger stays exactly one row tall.
    const trigger = canvas.getByRole('combobox', { name: 'Framework' })
    const rowMin = getComputedStyle(trigger).getPropertyValue('--size-row-min')
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    await expect(trigger.getBoundingClientRect().height).toBeCloseTo(parseFloat(rowMin) * rem, 0)
    await expect(option.querySelector('[data-combo~="multiline"] > :last-child')).toHaveTextContent(
      'Compiler-first framework',
    )
  },
}

/** itemControl="checkbox" shows a leading checkbox mark that follows the option state. */
export const CheckboxItems: Story = {
  args: {
    itemControl: 'checkbox',
    items: describedItems,
    parts: { root: { multiple: true, defaultValue: ['react'] } },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Framework' }))
    const svelte = canvas.getByRole('option', { name: /svelte/i })
    const mark = (option: HTMLElement) =>
      getComputedStyle(option.querySelector('[data-slot="checkmark"] [data-mark="check"]')!)
        .visibility
    await expect(mark(canvas.getByRole('option', { name: /react/i }))).toBe('visible')
    await expect(mark(svelte)).toBe('hidden')
    await userEvent.click(svelte)
    await waitFor(() => expect(mark(svelte)).toBe('visible'))
    await expect(svelte.querySelector('[data-part="item-indicator"]')).toBeNull()
  },
}

/**
 * Options are loading: the list shows placeholder rows that match option rows, and the popup
 * is marked busy until they arrive.
 */
export const Loading: Story = {
  args: { items: [], loading: true, parts: { root: { defaultOpen: true } } },
  play: async ({ canvasElement }) => {
    const content = await waitFor(() => {
      const element = canvasElement.ownerDocument.querySelector(
        '[data-scope="select"][data-part="content"]',
      )
      if (!element) throw new Error('content not rendered')
      return element
    })
    await expect(content).toHaveAttribute('aria-busy', 'true')
    await expect(content.querySelectorAll('[data-skeleton="item"]')).toHaveLength(4)
  },
}

/** Placeholder rows take the icon column when the select has icons. */
export const LoadingWithIcons: Story = {
  args: { icon: icons.code, items: [], loading: true, parts: { root: { defaultOpen: true } } },
}

/**
 * The value is known before its options: the trigger holds its place with a placeholder bar
 * instead of the placeholder text, and shows the label once the options arrive. Reload to
 * watch it again.
 */
export const LoadingSelectedValue: Story = {
  render: function LoadingSelectedValue({ label, ...args }) {
    const { loading, data, reload } = useSimulatedLoad(items)
    return (
      <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
        <Field label={label}>
          <Select
            {...args}
            loading={loading}
            items={data ?? []}
            parts={{ root: { defaultValue: ['svelte'] } }}
          />
        </Field>
        <Button variant="outline" size="sm" onClick={reload}>
          Reload options
        </Button>
      </div>
    )
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Framework' })
    await expect(trigger.querySelector('[data-value-pending] [data-skeleton="bar"]')).not.toBeNull()
    await expect(trigger).not.toHaveTextContent('Select an option')
    await waitFor(() => expect(trigger).toHaveTextContent('Svelte'), { timeout: 4000 })
  },
}

/** Group labels and rules are outside the collection and cannot be selected. */
export const Grouped: Story = {
  decorators: [
    (Story) => (
      <div style={{ inlineSize: '16rem', minBlockSize: '18rem' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: 'Time zone',
    items: [
      { value: 'Europe/Berlin', label: 'Berlin', group: 'Europe' },
      { value: 'Europe/London', label: 'London', group: 'Europe' },
      { value: 'Asia/Tokyo', label: 'Tokyo', group: 'Asia' },
      { value: 'Asia/Seoul', label: 'Seoul', group: 'Asia' },
    ],
    parts: { root: { defaultValue: ['Europe/London'] } },
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Time zone' })
    await userEvent.click(trigger)
    await waitFor(() => expect(canvas.getByRole('group', { name: 'Asia' })).toBeVisible())
    await expect(canvas.getAllByRole('option')).toHaveLength(4)
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await waitFor(() => expect(trigger).toHaveTextContent('Tokyo'))
    await userEvent.click(trigger)
    await waitFor(() =>
      expect(canvas.getByRole('option', { name: 'Tokyo' })).toHaveAttribute(
        'aria-selected',
        'true',
      ),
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
