# StructuredList / object

Configure the assembled component.

```tsx
import { useState } from 'react'
import { StructuredList } from '{{ui}}/structured-list'
import { ListItem } from '{{ui}}/list-item'
import { Tag } from '{{ui}}/tag'
import { Button } from '{{ui}}/button'

const columns = [
  { key: 'name', label: 'Project', width: 'minmax(0, 3fr)' },
  { key: 'tags', label: 'Topics', width: 'minmax(0, 2fr)' },
  { key: 'actions', label: 'Actions', width: 'auto', hideStackedLabel: true },
]
const projects = [
  { name: 'Design library', team: 'Design systems', tags: ['Components', 'Tokens'] },
  {
    name: 'Help center',
    team: 'Customer experience',
    tags: ['Content', 'Search', 'Accessibility'],
  },
  { name: 'Mobile checkout', team: 'Commerce', tags: ['Payments', 'Mobile'] },
]

export default function Projects({ showHeader = true }: { showHeader?: boolean }) {
  const [pinned, setPinned] = useState<string[]>([])
  const [archived, setArchived] = useState<string[]>([])
  function toggle(values: string[], name: string) {
    return values.includes(name) ? values.filter((value) => value !== name) : [...values, name]
  }
  return (
    <StructuredList columns={columns} aria-label="Projects" showHeader={showHeader}>
      {projects.map(({ name, team, tags }) => (
        <StructuredList.Row key={name}>
          <StructuredList.Cell column="name">
            <ListItem label={name} description={archived.includes(name) ? 'Archived' : team} />
          </StructuredList.Cell>
          <StructuredList.Cell column="tags">
            {tags.map((topic) => (
              <Tag key={topic}>{topic}</Tag>
            ))}
          </StructuredList.Cell>
          <StructuredList.Cell column="actions">
            <Button
              variant="ghost"
              aria-label={'Pin ' + name}
              aria-pressed={pinned.includes(name)}
              onClick={() => setPinned(toggle(pinned, name))}
            >
              {pinned.includes(name) ? 'Pinned' : 'Pin'}
            </Button>
            <Button
              variant="outline"
              aria-label={(archived.includes(name) ? 'Restore ' : 'Archive ') + name}
              onClick={() => setArchived(toggle(archived, name))}
            >
              {archived.includes(name) ? 'Restore' : 'Archive'}
            </Button>
          </StructuredList.Cell>
        </StructuredList.Row>
      ))}
    </StructuredList>
  )
}
```
