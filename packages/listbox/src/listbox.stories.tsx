import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Listbox } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'

const items = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { value: 'team', label: 'Team' },
  { value: 'enterprise', label: 'Enterprise', disabled: true },
]

const meta = {
  title: 'Components/Listbox',
  component: Listbox,
  args: { label: 'Plan', items, itemIndicator: icons.check },
  decorators: [(Story) => <div style={{ inlineSize: '16rem' }}>{Story()}</div>],
} satisfies Meta<typeof Listbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const pro = canvas.getByRole('option', { name: /pro/i })
    await userEvent.click(pro)
    await expect(pro).toHaveAttribute('aria-selected', 'true')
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
