import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor, within } from 'storybook/test'
import { Button } from '@spark/button/react.tsx'
import { Dialog } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Dialog',
  component: Dialog.Root,
  args: { modal: true, closeOnEscape: true, closeOnInteractOutside: true },
  render: (args) => (
    <Dialog.Root {...args}>
      <Dialog.Trigger asChild>
        <Button>Open dialog</Button>
      </Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Title>Edit profile</Dialog.Title>
          <Dialog.Description>
            Update your profile details, then close this dialog to return to the page.
          </Dialog.Description>
          <Dialog.CloseTrigger asChild>
            <Button variant="outline">Close</Button>
          </Dialog.CloseTrigger>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  ),
} satisfies Meta<typeof Dialog.Root>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const InitiallyOpen: Story = { args: { defaultOpen: true } }
export const NonModal: Story = { args: { modal: false } }

export const CustomizedWrapper: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Editable assembled component from the public component index. The parts prop forwards typed props to each nested primitive; change the source to add or remove parts.',
      },
    },
  },
  render: (args) => (
    <Dialog
      title="Edit profile"
      description="Update your profile details."
      trigger={<Button>Open dialog</Button>}
      parts={{ root: args }}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open dialog' })
    await expect(trigger).toHaveClass('spark-button', 'spark-button-default')
    await userEvent.click(trigger)
    const dialog = await within(document.body).findByRole('dialog', { name: 'Edit profile' })
    const close = within(dialog).getByRole('button', { name: 'Close' })
    await expect(close).toHaveClass('spark-button', 'spark-button-inline')
    await expect(close.closest('header')).toHaveAttribute(
      'data-layout',
      expect.stringContaining('modal-header'),
    )
    await userEvent.click(close)
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
}

/** Text alone renders as plain text in a native button, with no button look. */
export const TextTrigger: Story = {
  render: (args) => (
    <Dialog
      title="Edit profile"
      description="Update your profile details."
      trigger="Edit profile"
      parts={{ root: args }}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Edit profile' })
    await expect(trigger).not.toHaveClass('spark-button')
    await expect(getComputedStyle(trigger).borderStyle).toBe('none')
    await userEvent.click(trigger)
    const dialog = await within(document.body).findByRole('dialog', { name: 'Edit profile' })
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
}

export const WithFooter: Story = {
  render: (args) => (
    <Dialog
      title="Project notifications"
      trigger={<Button>Open settings</Button>}
      closeLabel="Done"
      description="Email updates are enabled for this project."
      footer={
        <Dialog.Context>
          {(dialog) => <Button onClick={() => dialog.setOpen(false)}>Keep settings</Button>}
        </Dialog.Context>
      }
      parts={{ root: args }}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open settings' })
    await userEvent.click(trigger)
    const action = await canvas.findByRole('button', { name: 'Keep settings' })
    await waitFor(() => expect(action).toBeVisible())
    await userEvent.click(canvas.getByRole('button', { name: 'Done' }))
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
