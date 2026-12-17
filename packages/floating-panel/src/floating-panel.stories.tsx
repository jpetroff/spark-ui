import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { FloatingPanel } from './react.tsx'
import { Button } from '@spark/button/react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Floating Panel',
  component: FloatingPanel,
  args: {
    title: 'Project notes',
    trigger: <Button variant="outline">Open notes</Button>,
    children: 'Drag the header to move this panel. Resize it from the bottom-right corner.',
  },
} satisfies Meta<typeof FloatingPanel>

export default meta
type Story = StoryObj<typeof meta>

/** The trigger is the Button you pass; the header's close trigger is a Button too. */
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open notes' })
    await expect(trigger).toHaveClass('spark-button', 'spark-button-outline')
    await userEvent.click(trigger)
    const close = await within(document.body).findByRole('button', { name: 'Close Window' })
    await expect(close).toHaveClass('spark-button', 'spark-button-ghost')
    await userEvent.click(close)
    await expect(within(document.body).queryByRole('button', { name: 'Close Window' })).toBeNull()
  },
}

/** Text alone renders as plain text in a native button, with no button look. */
export const TextTrigger: Story = {
  args: { trigger: 'Open notes' },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: 'Open notes' })
    await expect(trigger).not.toHaveClass('spark-button')
    await expect(getComputedStyle(trigger).borderStyle).toBe('none')
  },
}

export const Open: Story = {
  args: { parts: { root: { defaultOpen: true, defaultPosition: { x: 32, y: 32 } } } },
}
export const CustomizedWrapper: Story = {
  args: {
    title: 'Inspector',
    parts: {
      root: { defaultSize: { width: 360, height: 240 }, defaultPosition: { x: 48, y: 48 } },
      body: { style: { lineHeight: 1.8 } },
    },
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
