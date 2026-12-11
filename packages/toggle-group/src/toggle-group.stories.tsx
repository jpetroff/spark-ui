import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { ToggleGroup } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'

const items = [
  { value: 'list', label: 'List' },
  { value: 'grid', label: 'Grid' },
  { value: 'board', label: 'Board', disabled: true },
]

const meta = {
  title: 'Components/ToggleGroup',
  component: ToggleGroup,
  args: { label: 'View', items },
} satisfies Meta<typeof ToggleGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const grid = canvas.getByRole('radio', { name: 'Grid' })
    await userEvent.click(grid)
    await expect(grid).toHaveAttribute('aria-checked', 'true')
  },
}
export const Selected: Story = { args: { parts: { root: { defaultValue: ['list'] } } } }
export const Multiple: Story = {
  args: {
    label: 'Formatting',
    items: [
      { value: 'bold', label: 'Bold', icon: icons.bold, iconOnly: true },
      { value: 'italic', label: 'Italic', icon: icons.italic, iconOnly: true },
      { value: 'underline', label: 'Underline', icon: icons.underline, iconOnly: true },
    ],
    parts: { root: { multiple: true, defaultValue: ['bold'] } },
  },
  play: async ({ canvas, userEvent }) => {
    const italic = canvas.getByRole('button', { name: 'Italic' })
    await userEvent.click(italic)
    await expect(italic).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByRole('button', { name: 'Bold' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  },
}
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
export const Disabled: Story = {
  args: { parts: { root: { disabled: true, defaultValue: ['list'] } } },
}
