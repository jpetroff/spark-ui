import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor, within } from 'storybook/test'
import { Toast } from './react.tsx'
import { useState } from 'react'
import { Button } from '@spark/button/react.tsx'
import { createToaster, type ToastPlacement, type ToastType } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'
function ToastDemo({
  type = 'success',
  placement = 'bottom-end',
  overlap = true,
}: {
  type?: ToastType
  placement?: ToastPlacement
  /** Tuck older toasts behind the newest one (true) or list them all (false). */
  overlap?: boolean
}) {
  const [toaster] = useState(() => createToaster({ placement, overlap, gap: 16 }))
  return (
    <div>
      <Button
        parts={{
          button: {
            onClick: () =>
              toaster.create({
                title: type === 'error' ? 'Could not save' : 'Changes saved',
                description: type === 'error' ? 'Please try again.' : 'Your project is up to date.',
                type,
              }),
          },
        }}
      >
        Show notification
      </Button>
      <Toast toaster={toaster} parts={{ toaster: { label: 'Project notifications' } }} />
    </div>
  )
}
const meta = {
  title: 'Components/Toast',
  component: ToastDemo,
  args: {},
  parameters: {
    docs: {
      description: {
        component:
          'Create a stable toaster store, render the Toast sample once, then call toaster.create() to show notifications.',
      },
    },
  },
  render: (args) => <ToastDemo key={`${args.placement}-${args.overlap}`} {...args} />,
} satisfies Meta<typeof ToastDemo>

export default meta
type Story = StoryObj<typeof meta>

/** The dismiss trigger is a Button (variant="outline"); it takes every Button change. */
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show notification' }))
    const body = within(document.body)
    const dismiss = await body.findByRole('button', { name: 'Dismiss notification' })
    await expect(dismiss).toHaveClass('spark-button', 'spark-button-outline')
    await expect(dismiss).toHaveAttribute('data-part', 'close-trigger')
    await expect(dismiss.closest('[data-part="root"]')).toHaveAttribute('data-layout', 'toast')
    await expect(dismiss.parentElement).toHaveAttribute('data-combo', 'trailing center')
  },
}

export const Error: Story = { args: { type: 'error' } }
export const CustomizedWrapper: Story = { args: { placement: 'top-end' } }

/** Without overlap every toast stays in view: each new one slides in and the rest make room. */
export const Stacked: Story = {
  args: { overlap: false },
  play: async ({ canvas, userEvent }) => {
    const show = canvas.getByRole('button', { name: 'Show notification' })
    await userEvent.click(show)
    await userEvent.click(show)
    await userEvent.click(show)
    const body = within(document.body)
    await waitFor(
      () => {
        const boxes = body
          .getAllByRole('status')
          .filter((toast) => toast.dataset.state === 'open')
          .map((toast) => toast.getBoundingClientRect())
          .sort((a, b) => a.top - b.top)
        expect(boxes).toHaveLength(3)
        for (let i = 1; i < boxes.length; i++) {
          expect(boxes[i].top).toBeGreaterThanOrEqual(boxes[i - 1].bottom)
        }
      },
      { timeout: 3000 },
    )
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
