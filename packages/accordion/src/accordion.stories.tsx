import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Accordion } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const items = [
  { value: 'shipping', label: 'Shipping', content: 'Orders ship within two business days.' },
  { value: 'returns', label: 'Returns', content: 'Return any item within 30 days for a refund.' },
  {
    value: 'warranty',
    label: 'Warranty',
    content: 'Hardware is covered for one year.',
    disabled: true,
  },
]

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  args: { items, indicator: icons.caret },
  decorators: [(Story) => <div style={{ inlineSize: '24rem' }}>{Story()}</div>],
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /returns/i })
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByText(/within 30 days/)).toBeVisible()
  },
}
export const Expanded: Story = { args: { parts: { root: { defaultValue: ['shipping'] } } } }
export const Multiple: Story = {
  args: { parts: { root: { multiple: true, defaultValue: ['shipping', 'returns'] } } },
}
export const Disabled: Story = {
  args: { parts: { root: { disabled: true } } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /shipping/i })).toBeDisabled()
  },
}
/** Leading item icons share the icon slot (Tabler icons are Storybook-only). */
export const WithIcons: Story = {
  args: {
    items: [
      { ...items[0], icon: icons.globe },
      { ...items[1], icon: icons.arrow },
      { ...items[2], icon: icons.cog },
    ],
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
