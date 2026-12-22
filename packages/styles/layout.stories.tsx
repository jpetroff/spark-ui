import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { Button } from '@spark/button/react.tsx'
import { Checkbox } from '@spark/checkbox/react.tsx'
import { Dialog } from '@spark/dialog/react.tsx'
import { Popover } from '@spark/popover/react.tsx'
import { Toast, createToaster } from '@spark/toast/react.tsx'

const densities = ['sm', 'default', 'lg'] as const
type Density = (typeof densities)[number]

const meta = {
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  tags: ['!autodocs'],
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

function Sidebar({ density }: { density: Density }) {
  const [toaster] = useState(() => createToaster({ placement: 'bottom-end' }))
  return (
    <aside
      data-layout={`sidebar column ${density}`}
      data-spark-layer="1"
      style={{ background: 'var(--color-background-surface)' }}
    >
      <strong>Density {density}</strong>
      <Dialog
        trigger={<Button variant="outline">Project settings</Button>}
        title="Project notification preferences"
        description="Choose which updates you receive."
        footer={
          <Dialog.Context>
            {(dialog) => <Button onClick={() => dialog.setOpen(false)}>Save settings</Button>}
          </Dialog.Context>
        }
      >
        <Checkbox>Weekly summary</Checkbox>
      </Dialog>
      <Popover
        trigger={<Button variant="outline">Billing details</Button>}
        title="Monthly billing and renewals"
        description="Your plan renews on the first day of each month."
        parts={{ trigger: { asChild: true } }}
        footer={
          <Popover.Context>
            {(popover) => <Button onClick={() => popover.setOpen(false)}>Got it</Button>}
          </Popover.Context>
        }
      />
      <Button
        variant="outline"
        onClick={() =>
          toaster.create({
            title: 'Settings saved',
            description: 'Your notification preferences are up to date.',
            type: 'success',
          })
        }
      >
        Show notification
      </Button>
      <Toast toaster={toaster} />
    </aside>
  )
}

/** Compare the sidebar and open each surface at its inherited density. */
export const LayoutPatterns: Story = {
  render: () => (
    <main data-layout="outer grid">
      {densities.map((density) => (
        <Sidebar key={density} density={density} />
      ))}
    </main>
  ),
  play: async ({ canvas, userEvent }) => {
    const sidebars = canvas.getAllByRole('complementary')
    const insets = sidebars.map((sidebar) =>
      parseFloat(getComputedStyle(sidebar).paddingInlineStart),
    )
    await expect(insets[0]).toBeGreaterThan(0)
    await expect(insets[1]).toBeGreaterThan(insets[0])
    await expect(insets[2]).toBeGreaterThan(insets[1])
    const trigger = canvas.getAllByRole('button', { name: 'Project settings' })[1]
    await userEvent.click(trigger)
    const dialog = await canvas.findByRole('dialog')
    await waitFor(() => expect(dialog).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(trigger).toHaveFocus())
  },
}
