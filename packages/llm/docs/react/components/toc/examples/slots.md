# Toc / slots

Supply custom content.

```tsx
import { IconListDetails } from '@tabler/icons-react'
import { Toc } from '{{ui}}/toc'

const headings = [
  { value: 'slots-overview', label: 'Overview', depth: 2 },
  { value: 'slots-pricing', label: 'Pricing', depth: 2 },
]

export default function TocSlots() {
  return (
    <Toc
      items={headings}
      title={
        <>
          <IconListDetails aria-hidden="true" size="1em" /> In this guide
        </>
      }
      parts={{ content: { style: { blockSize: '10rem', overflow: 'auto' } } }}
    >
      {headings.map(({ value, label }) => (
        <section key={value}>
          <h3 id={value}>{label}</h3>
          <p>{'Any React content scrolls here. '.repeat(10)}</p>
        </section>
      ))}
    </Toc>
  )
}
```
