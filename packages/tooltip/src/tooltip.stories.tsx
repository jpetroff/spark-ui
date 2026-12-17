import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Tooltip } from './react.tsx'
import { Button } from '@spark/button/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: {
    content: 'Copy to clipboard',
    children: <Button variant="outline">Copy</Button>,
    parts: { root: { openDelay: 0, closeDelay: 0 } },
  },
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

/** The trigger is the Button you pass: Tooltip adds behavior and ARIA, never a look of its own. */
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Copy' })
    await expect(trigger).toHaveClass('spark-button', 'spark-button-outline')
    await userEvent.hover(trigger)
    await expect(await canvas.findByRole('tooltip')).toHaveTextContent('Copy to clipboard')
  },
}

/** An icon-only Button names itself with aria-label; the tooltip shows the same words. */
export const IconButtonTrigger: Story = {
  args: { children: <Button variant="ghost" icon={icons.copy} aria-label="Copy" /> },
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button', { name: 'Copy' }))
    await expect(await canvas.findByRole('tooltip')).toHaveTextContent('Copy to clipboard')
  },
}

/** Text alone renders as plain text in a native button, with no button look. */
export const TextTrigger: Story = {
  args: { children: 'Copy' },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Copy' })
    await expect(trigger).not.toHaveClass('spark-button')
    await expect(getComputedStyle(trigger).borderStyle).toBe('none')
    await userEvent.hover(trigger)
    await expect(await canvas.findByRole('tooltip')).toHaveTextContent('Copy to clipboard')
  },
}

/** Any focusable element works, such as a link: it keeps its own look and gets the tooltip. */
export const LinkTrigger: Story = {
  args: { content: 'Opens the changelog', children: <a href="#changelog">What’s new</a> },
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: 'What’s new' })
    await userEvent.hover(link)
    await expect(await canvas.findByRole('tooltip')).toHaveTextContent('Opens the changelog')
  },
}
export const Open: Story = { args: { parts: { root: { defaultOpen: true } } } }
export const NoArrow: Story = { args: { showArrow: false, parts: { root: { defaultOpen: true } } } }
export const Placement: Story = {
  args: { parts: { root: { defaultOpen: true, positioning: { placement: 'right' } } } },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
