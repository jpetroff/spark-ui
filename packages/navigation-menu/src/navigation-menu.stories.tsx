import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { NavigationMenu } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const items = [
  {
    value: 'docs',
    label: 'Docs',
    links: [
      {
        href: '#start',
        label: 'Get started',
        description: 'Install and assemble',
        icon: icons.home,
      },
      {
        href: '#styling',
        label: 'Styling',
        description: 'Tokens, themes and CSS',
        icon: icons.pen,
      },
      {
        href: '#a11y',
        label: 'Accessibility',
        description: 'Keyboard and ARIA support',
        icon: icons.user,
      },
    ],
  },
  {
    value: 'components',
    label: 'Components',
    links: [
      { href: '#forms', label: 'Forms', icon: icons.list },
      { href: '#overlays', label: 'Overlays', icon: icons.columns },
    ],
  },
  { value: 'blog', label: 'Blog', href: '#blog' },
]

const meta = {
  title: 'Components/NavigationMenu',
  component: NavigationMenu,
  args: { label: 'Main', items },
  parameters: { layout: 'padded' },
  decorators: [(Story) => <div style={{ minBlockSize: '18rem' }}>{Story()}</div>],
} satisfies Meta<typeof NavigationMenu>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Panel triggers are ghost Buttons whose end icon turns while their panel is open. The Button
 * keeps its own pressed look while its panel is open.
 */
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: /docs/i })
    await expect(trigger).toHaveClass('spark-button', 'spark-button-ghost')
    const closed = getComputedStyle(trigger).backgroundColor
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('data-state', 'open')
    const link = await canvas.findByRole('link', { name: /get started/i })
    await expect(link).toBeVisible()
    // Move the pointer into the panel: the trigger is no longer hovered or pressed.
    await userEvent.hover(link)
    await expect(trigger).toHaveAttribute('data-state', 'open')
    await waitFor(() => expect(getComputedStyle(trigger).backgroundColor).not.toBe(closed))
  },
}
export const Open: Story = { args: { parts: { root: { defaultValue: 'docs' } } } }
export const CurrentLink: Story = {
  args: {
    items: [
      { ...items[0], links: items[0].links!.map((link, i) => ({ ...link, current: i === 1 })) },
      ...items.slice(1),
    ],
    parts: { root: { defaultValue: 'docs' } },
  },
}
export const Vertical: Story = { args: { parts: { root: { orientation: 'vertical' } } } }

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
