# Table / slots

Supply rich caption content and span adjacent cells.

```tsx
import { Table } from '{{ui}}/table'

export default function Storage() {
  return (
    <Table
      caption={
        <>
          Storage usage <small>(GB)</small>
        </>
      }
    >
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>Storage</Table.HeaderCell>
          <Table.HeaderCell>Used</Table.HeaderCell>
          <Table.HeaderCell>Limit</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.HeaderCell scope="row">Media</Table.HeaderCell>
          <Table.Cell>82</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.HeaderCell scope="row">Backups</Table.HeaderCell>
          <Table.Cell colSpan={2}>Unlimited</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  )
}
```
