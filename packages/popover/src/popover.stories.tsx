import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { Button } from '@spark/button/react.tsx'
import { Popover } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Popover',
  component: Popover.Root,
  args: { modal: false, closeOnEscape: true, closeOnInteractOutside: true },
  render: (args) => (
    <Popover.Root {...args}>
      <Popover.Trigger asChild>
        <Button.Root variant="outline">Open popover</Button.Root>
      </Popover.Trigger>
      <Popover.Positioner>
        <Popover.Content>
          <Popover.Title>Notifications</Popover.Title>
          <Popover.Description>
            You are all caught up. New notifications will appear here.
          </Popover.Description>
          <Popover.CloseTrigger asChild>
            <Button.Root size="sm">Close</Button.Root>
          </Popover.CloseTrigger>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  ),
} satisfies Meta<typeof Popover.Root>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const InitiallyOpen: Story = { args: { defaultOpen: true } }
export const Modal: Story = { args: { modal: true } }
export const Top: Story = { args: { positioning: { placement: 'top' } } }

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
    <Popover
      title="Notifications"
      description="You are all caught up. New notifications will appear here."
      trigger={<Button.Root variant="outline">Open popover</Button.Root>}
      closeLabel={<Button.Root size="sm">Close</Button.Root>}
      parts={{ root: args, trigger: { asChild: true }, closeTrigger: { asChild: true } }}
    />
  ),
}

export const WithFooter: Story = {
  render: (args) => (
    <Popover
      title="Notifications"
      description="You are all caught up."
      footer={
        <Popover.Context>
          {(popover) => <Button onClick={() => popover.setOpen(false)}>Done</Button>}
        </Popover.Context>
      }
      parts={{ root: args }}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open popover' })
    await userEvent.click(trigger)
    const action = await canvas.findByRole('button', { name: 'Done' })
    await waitFor(() => expect(action).toBeVisible())
    await userEvent.click(canvas.getByRole('button', { name: /^close$/i }))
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
