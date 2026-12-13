import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Combobox } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const items = [
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
  { value: 'it', label: 'Italy' },
  { value: 'es', label: 'Spain' },
  { value: 'pt', label: 'Portugal', disabled: true },
]

const meta = {
  title: 'Components/Combobox',
  component: Combobox,
  args: {
    label: 'Country',
    items,
    indicator: icons.caret,
    clearIcon: icons.close,
    itemIndicator: icons.check,
  },
  decorators: [
    (Story) => <div style={{ inlineSize: '18rem', minBlockSize: '16rem' }}>{Story()}</div>,
  ],
} satisfies Meta<typeof Combobox>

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

/** Options render as ListItem with a second description line. */
export const WithDescription: Story = {
  args: { items: describedItems, parts: { root: { defaultOpen: true } } },
  play: async ({ canvas }) => {
    const option = canvas.getByRole('option', { name: /germany/i })
    await expect(option.querySelector('.spark-list-item-description')).toHaveTextContent('Berlin')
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
      getComputedStyle(option.querySelector('.spark-list-item-checkbox [data-mark="check"]')!)
        .visibility,
    ).toBe('visible')
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
