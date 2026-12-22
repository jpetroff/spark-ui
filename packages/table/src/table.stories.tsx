import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { compositionStories } from '@/docs/composition.tsx'
import Members from './examples/object.tsx'
import Seats from './examples/parts.tsx'
import Storage from './examples/slots.tsx'
import { Table } from './react.tsx'

const meta = {
  title: 'Components/Table',
  component: Table,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof Table>

export const WorkspaceMembers: Story = {
  render: () => <Members />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('table', { name: 'Workspace members' })).toBeVisible()
    await expect(canvas.getAllByRole('columnheader')).toHaveLength(4)
    await userEvent.click(canvas.getByRole('button', { name: 'Pause access for Sofia Chen' }))
    const resume = canvas.getByRole('button', { name: 'Resume access for Sofia Chen' })
    await expect(resume).toHaveFocus()
    await userEvent.click(resume)
    await expect(canvas.getByRole('button', { name: 'Pause access for Sofia Chen' })).toBeVisible()
  },
}

export const NarrowContainer: Story = {
  render: () => (
    <div style={{ maxInlineSize: '20rem' }}>
      <Members />
    </div>
  ),
  play: async ({ canvas }) => {
    const table = canvas.getByRole('table')
    const container = table.parentElement!
    await expect(container.scrollWidth).toBeGreaterThan(container.clientWidth)
    await expect(canvas.getByRole('columnheader', { name: 'Member' })).toBeVisible()
    await expect(canvas.getByRole('cell', { name: 'Editor' })).toHaveStyle({
      display: 'table-cell',
    })
  },
}

export const RowHeadingsAndTotals: Story = {
  render: () => <Seats />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('table', { name: 'Team seats' })).toBeVisible()
    await expect(canvas.getByRole('rowheader', { name: 'Total' })).toHaveAttribute('scope', 'row')
  },
}
export const SpanningCells: Story = {
  render: () => <Storage />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('cell', { name: 'Unlimited' })).toHaveAttribute('colspan', '2')
  },
}
export const Empty: Story = {
  render: () => (
    <Table caption="Pending invitations">
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>Email</Table.HeaderCell>
          <Table.HeaderCell>Sent</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell colSpan={2}>No pending invitations</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
}
export const Densities: Story = {
  render: () => (
    <>
      {['sm', 'default', 'lg'].map((density) => (
        <div key={density} data-density={density}>
          <Seats />
        </div>
      ))}
    </>
  ),
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
