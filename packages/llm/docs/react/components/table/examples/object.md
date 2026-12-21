# Table / object

Render a record per row with team tags and a per-member access control.

```tsx
import { useState } from 'react'
import { Table } from '{{ui}}/table'
import { ListItem } from '{{ui}}/list-item'
import { Tag } from '{{ui}}/tag'
import { Button } from '{{ui}}/button'

const members = [
  { name: 'Sofia Chen', email: 'sofia@example.com', teams: ['Design', 'Research'], role: 'Editor' },
  { name: 'Marcus Reid', email: 'marcus@example.com', teams: ['Engineering'], role: 'Admin' },
  { name: 'Nina Patel', email: 'nina@example.com', teams: ['Design', 'Mobile'], role: 'Viewer' },
]

export default function Members() {
  const [paused, setPaused] = useState<string[]>([])
  return (
    <Table aria-label="Workspace members" style={{ minInlineSize: '36rem' }}>
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>Member</Table.HeaderCell>
          <Table.HeaderCell>Teams</Table.HeaderCell>
          <Table.HeaderCell>Role</Table.HeaderCell>
          <Table.HeaderCell>Access</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {members.map(({ name, email, teams, role }) => {
          const inactive = paused.includes(email)
          const action = inactive ? 'Resume' : 'Pause'
          return (
            <Table.Row key={email}>
              <Table.Cell>
                <ListItem label={name} description={email} />
              </Table.Cell>
              <Table.Cell>
                <div data-layout="row wrap">
                  {teams.map((team) => (
                    <Tag key={team}>{team}</Tag>
                  ))}
                </div>
              </Table.Cell>
              <Table.Cell>{role}</Table.Cell>
              <Table.Cell>
                <Button
                  type="button"
                  variant="outline"
                  aria-label={action + ' access for ' + name}
                  onClick={() =>
                    setPaused(inactive ? paused.filter((id) => id !== email) : [...paused, email])
                  }
                >
                  {action}
                </Button>
              </Table.Cell>
            </Table.Row>
          )
        })}
      </Table.Body>
    </Table>
  )
}
```
