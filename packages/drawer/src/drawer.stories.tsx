import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Drawer } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  args: {
    title: 'Filters',
    description: 'Narrow the results by status and owner.',
    trigger: 'Show filters',
    children: <p style={{ margin: 0 }}>Filter controls go here.</p>,
    closeIcon: icons.close,
  },
} satisfies Meta<typeof Drawer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show filters' }))
    await expect(await canvas.findByRole('dialog', { name: 'Filters' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
  },
}
export const FromEnd: Story = {
  args: { showGrabber: false, parts: { root: { swipeDirection: 'end' } } },
}
export const FromStart: Story = {
  args: { showGrabber: false, parts: { root: { swipeDirection: 'start' } } },
}
export const FromTop: Story = { args: { parts: { root: { swipeDirection: 'up' } } } }
export const SnapPoints: Story = {
  args: { parts: { root: { snapPoints: [0.5, 1], defaultSnapPoint: 0.5 } } },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
