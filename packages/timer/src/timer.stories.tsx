import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Timer } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Timer',
  component: Timer,
  args: { label: 'Break timer', parts: { root: { countdown: true, startMs: 5 * 60 * 1000 } } },
} satisfies Meta<typeof Timer>

export default meta
type Story = StoryObj<typeof meta>

export const Countdown: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Start' }))
    await expect(canvas.getByRole('button', { name: 'Pause' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Pause' }))
    await expect(canvas.getByRole('button', { name: 'Resume' })).toBeVisible()
  },
}
export const Stopwatch: Story = {
  args: {
    label: 'Elapsed time',
    units: ['minutes', 'seconds'],
    parts: { root: { countdown: false, startMs: 0, autoStart: true } },
  },
}
export const Days: Story = {
  args: {
    label: 'Time until launch',
    units: ['days', 'hours', 'minutes', 'seconds'],
    actions: [],
    parts: { root: { countdown: true, startMs: 3 * 24 * 60 * 60 * 1000, autoStart: true } },
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeObject: StoryObj = compose.object
