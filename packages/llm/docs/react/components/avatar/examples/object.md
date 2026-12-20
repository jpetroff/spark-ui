# Avatar / object

Use the assembled component.

```tsx
import { Avatar } from '{{ui}}/avatar'

const portrait =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#6b5b95"/><circle cx="32" cy="26" r="12" fill="#f3e9dc"/><rect x="14" y="42" width="36" height="22" rx="11" fill="#f3e9dc"/></svg>',
  )

const team = [
  { name: 'Ada Lovelace', src: portrait },
  { name: 'Alan Turing' },
  { name: 'Grace Hopper' },
]

export default function AvatarObject() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      {team.map(({ name, src }) => (
        <Avatar
          key={name}
          name={name}
          src={src}
          parts={{
            root: { title: name, onStatusChange: ({ status }) => console.log(name, status) },
            image: { loading: 'lazy' },
          }}
        />
      ))}
    </div>
  )
}
```
