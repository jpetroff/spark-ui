import type { ComponentProps } from 'react'
import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { Combobox } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'
import { useSimulatedLoad } from '@/docs/simulated-load.ts'

const items = [
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy' },
  { value: 'es', label: 'Spain' },
  { value: 'pt', label: 'Portugal', disabled: true },
]

/** The control sits in a Field, which labels it. `label` is the story's Field label. */
type StoryArgs = ComponentProps<typeof Combobox> & { label: string }

const meta = {
  title: 'Components/Combobox',
  component: Combobox,
  render: ({ label, ...args }) => (
    <Field label={label}>
      <Combobox {...args} />
    </Field>
  ),
  args: {
    label: 'Country',
    items,
  },
  decorators: [
    (Story) => <div style={{ inlineSize: '18rem', minBlockSize: '16rem' }}>{Story()}</div>,
  ],
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox'), 'ger')
    const options = await canvas.findAllByRole('option')
    await expect(options).toHaveLength(1)
    await userEvent.click(options[0])
    await expect(canvas.getByRole('combobox')).toHaveValue('Germany')
  },
}
export const Selected: Story = { args: { parts: { root: { defaultValue: ['it'] } } } }
export const Multiple: Story = {
  args: { parts: { root: { multiple: true, defaultValue: ['fr', 'es'] } } },
}
export const Invalid: Story = { args: { parts: { root: { invalid: true } } } }
export const Disabled: Story = { args: { parts: { root: { disabled: true } } } }
/** Options with leading icons (Tabler icons are Storybook-only). */
export const WithIcons: Story = {
  args: {
    items: items.map((item) => ({ ...item, icon: icons.globe })),
    parts: { root: { defaultValue: ['it'] } },
  },
}

const describedItems = [
  { value: 'fr', label: 'France', description: 'Paris · EUR', icon: icons.globe },
  { value: 'de', label: 'Germany', description: 'Berlin · EUR', icon: icons.globe },
  { value: 'ch', label: 'Switzerland', description: 'Bern · CHF', icon: icons.globe },
]

/** Options are data-combo rows with a second description line. */
export const WithDescription: Story = {
  args: { items: describedItems, parts: { root: { defaultOpen: true } } },
  play: async ({ canvas }) => {
    const option = canvas.getByRole('option', { name: /germany/i })
    await expect(option.querySelector('[data-combo~="multiline"] > :last-child')).toHaveTextContent(
      'Berlin',
    )
  },
}

/** itemControl="checkbox" shows a leading checkbox mark for each selected option. */
export const CheckboxItems: Story = {
  args: {
    items: describedItems,
    itemControl: 'checkbox',
    parts: { root: { multiple: true, defaultOpen: true, defaultValue: ['de'] } },
  },
  play: async ({ canvas }) => {
    const option = canvas.getByRole('option', { name: /germany/i })
    await expect(
      getComputedStyle(option.querySelector('[data-slot="checkmark"] [data-mark="check"]')!)
        .visibility,
    ).toBe('visible')
  },
}

/**
 * The built-in buttons are inline Buttons (variant="inline"): one icon tall at every density,
 * so the control stays exactly --size-row-min tall.
 */
export const InlineButtonDensities: Story = {
  render: ({ label, ...args }) => (
    <div style={{ display: 'grid', gap: 16 }}>
      {(['sm', 'default', 'lg'] as const).map((density) => (
        <div key={density} data-density={density}>
          <Field label={label}>
            <Combobox {...args} parts={{ root: { defaultValue: ['de'] } }} />
          </Field>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    const controls = canvasElement.querySelectorAll<HTMLElement>(
      "[data-scope='combobox'][data-part='control']",
    )
    await expect(controls).toHaveLength(3)
    for (const control of controls) {
      const style = getComputedStyle(control)
      const rowMin = parseFloat(style.getPropertyValue('--size-row-min')) * rem
      const icon = parseFloat(style.getPropertyValue('--size-icon')) * rem
      await expect(control.getBoundingClientRect().height).toBeCloseTo(rowMin, 0)
      const buttons = control.querySelectorAll<HTMLElement>('.spark-button-inline:not([hidden])')
      await expect(buttons.length).toBeGreaterThan(0)
      for (const button of buttons) {
        const { width, height } = button.getBoundingClientRect()
        await expect(height).toBeCloseTo(icon, 0)
        await expect(width).toBeCloseTo(icon, 0)
      }
    }
  },
}

/**
 * Results are loading: placeholder rows replace the "No results" text, and assistive
 * technology hears "Loading results".
 */
export const Loading: Story = {
  args: { items: [], loading: true, parts: { root: { defaultOpen: true } } },
  play: async ({ canvasElement }) => {
    const content = await waitFor(() => {
      const element = canvasElement.ownerDocument.querySelector(
        '[data-scope="combobox"][data-part="content"]',
      )
      if (!element) throw new Error('content not rendered')
      return element
    })
    await expect(content.querySelectorAll('[data-skeleton="item"]')).toHaveLength(4)
    await expect(content).not.toHaveTextContent('No results')
  },
}

/**
 * A search that fetches as you type: each change starts a request, and the rows show
 * placeholders until it answers. The typed text and focus stay put throughout.
 */
export const LoadingWhileSearching: Story = {
  render: function LoadingWhileSearching({ label, ...args }) {
    const [loading, setLoading] = useState(false)
    const [results, setResults] = useState(items)
    return (
      <Field label={label}>
        <Combobox
          {...args}
          loading={loading}
          items={results}
          parts={{
            root: {
              onInputValueChange: ({ reason }) => {
                if (reason !== 'input-change') return
                setLoading(true)
                setResults([])
                setTimeout(() => {
                  setResults(items)
                  setLoading(false)
                }, 900)
              },
            },
          }}
        />
      </Field>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('combobox', { name: 'Country' })
    await userEvent.type(input, 'ger')
    await expect(input).toHaveFocus()
    await expect(input).toHaveValue('ger')
    await waitFor(() => expect(canvas.getByRole('option', { name: 'Germany' })).toBeVisible(), {
      timeout: 4000,
    })
  },
}

/**
 * The value is known before its options: a placeholder bar holds its place in the input, and
 * the label fills in when the options arrive.
 */
export const LoadingSelectedValue: Story = {
  render: function LoadingSelectedValue({ label, ...args }) {
    const { loading, data } = useSimulatedLoad(items)
    return (
      <Field label={label}>
        <Combobox
          {...args}
          loading={loading}
          items={data ?? []}
          parts={{ root: { defaultValue: ['it'] } }}
        />
      </Field>
    )
  },
  play: async ({ canvas, canvasElement }) => {
    const input = canvas.getByRole('combobox', { name: 'Country' })
    await expect(canvasElement.querySelector('[data-value-pending]')).not.toBeNull()
    await waitFor(() => expect(input).toHaveValue('Italy'), { timeout: 4000 })
    await expect(canvasElement.querySelector('[data-value-pending]')).toBeNull()
  },
}

/** Filtering removes empty groups and the rule between them. */
export const Grouped: Story = {
  args: {
    items: [
      { value: 'fr', label: 'France', group: 'Europe' },
      { value: 'es', label: 'Spain', group: 'Europe' },
      { value: 'jp', label: 'Japan', group: 'Asia' },
      { value: 'kr', label: 'South Korea', group: 'Asia' },
    ],
  },
  play: async ({ canvas, userEvent, canvasElement }) => {
    const input = canvas.getByRole('combobox')
    await userEvent.type(input, 'a')
    await waitFor(() => expect(canvas.getByRole('group', { name: 'Asia' })).toBeVisible())
    await expect(canvas.getByRole('group', { name: 'Europe' })).toBeVisible()
    await expect(canvasElement.querySelector('[data-slot="list-divider"]')).toBeVisible()
    await userEvent.type(input, 'nce')
    await expect(canvas.queryByRole('group', { name: 'Asia' })).toBeNull()
    await expect(canvas.getAllByRole('option')).toHaveLength(1)
    await expect(canvasElement.querySelector('[data-slot="list-divider"]')).toBeNull()
    await userEvent.type(input, 'x')
    await expect(canvas.queryByRole('group', { name: 'Europe' })).toBeNull()
    await expect(canvas.getByText('No results')).toBeVisible()
    await userEvent.clear(input)
    await userEvent.type(input, 'a')
    await expect(canvas.getAllByRole('option')).toHaveLength(4)
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
