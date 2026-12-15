import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { useState } from 'react'
import { expect, waitFor } from 'storybook/test'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'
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
  render: function Controlled({ label, ...args }) {
    const [value, setValue] = useState<string[]>([])
    return (
      <Field label={label}>
        <Select
          {...args}
          parts={{ root: { value, onValueChange: (details) => setValue(details.value) } }}
        />
      </Field>
    )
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
      expect(optionIcon!.getBoundingClientRect().left).toBeCloseTo(
        triggerIcon.getBoundingClientRect().left,
        0,
      )
    })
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

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
