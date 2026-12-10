import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Combobox } from './react.tsx'
import { icons } from '@/icons.tsx'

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
  args: { label: 'Country', items },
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
/** Icons for the clear and open buttons, options and selected marker (Line Awesome is Storybook-only). */
export const WithIcons: Story = {
  args: {
    indicator: icons.caret,
    clearIcon: icons.close,
    itemIndicator: icons.check,
    items: items.map((item) => ({ ...item, icon: icons.globe })),
    parts: { root: { defaultValue: ['it'] } },
  },
}
