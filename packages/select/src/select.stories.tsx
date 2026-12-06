import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './react.tsx'
import { useState } from 'react'
import { expect, waitFor } from 'storybook/test'
const items = [
  { value: 'react', label: 'React' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'vue', label: 'Vue', disabled: true },
]
const meta = {
  title: 'Components/Select',
  component: Select,
  args: { label: 'Framework', items },
} satisfies Meta<typeof Select>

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
  render: function Controlled(args) {
    const [value, setValue] = useState<string[]>([])
    return (
      <Select
        {...args}
        parts={{ root: { value, onValueChange: (details) => setValue(details.value) } }}
      />
    )
  },
}

/** Replace the text caret and check mark with any icon element (Line Awesome is Storybook-only). */
export const IconIndicators: Story = {
  args: {
    indicator: <i className="las la-angle-down" />,
    itemIndicator: <i className="las la-check" />,
    parts: { root: { defaultValue: ['react'] } },
  },
}

/**
 * Trigger and option icons share one column, as do the value and option text
 * (Line Awesome is Storybook-only).
 */
export const WithIcons: Story = {
  args: {
    icon: <i className="las la-code" />,
    items: [
      { value: 'react', label: 'React', icon: <i className="las la-atom" /> },
      { value: 'svelte', label: 'Svelte', icon: <i className="las la-fire" /> },
      { value: 'vue', label: 'Vue', icon: <i className="las la-leaf" />, disabled: true },
    ],
    indicator: <i className="las la-angle-down" />,
    itemIndicator: <i className="las la-check" />,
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
