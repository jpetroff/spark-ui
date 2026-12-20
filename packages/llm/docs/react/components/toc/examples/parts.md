# Toc / parts

Customize individual parts.

```tsx
import { useRef } from 'react'
import { Toc } from '{{ui}}/toc'

const headings = [
  { value: 'parts-install', label: 'Install', depth: 2 },
  { value: 'parts-usage', label: 'Usage', depth: 2 },
  { value: 'parts-props', label: 'Props', depth: 3 },
]

export default function TocParts() {
  const article = useRef<HTMLElement | null>(null)
  return (
    <Toc.Root items={headings} scrollEl={() => article.current}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 10rem', gap: '1rem' }}>
        <article ref={article} style={{ blockSize: '12rem', overflow: 'auto' }}>
          {headings.map(({ value, label }) => (
            <section key={value}>
              <h3 id={value}>{label}</h3>
              <p>{'Spark distributes editable source. '.repeat(8)}</p>
            </section>
          ))}
        </article>
        <Toc.Nav>
          <Toc.Title>Contents</Toc.Title>
          <Toc.List>
            <Toc.Indicator />
            {headings.map((item) => (
              <Toc.Item key={item.value} item={item}>
                <Toc.Link data-combo="block" href={`#${item.value}`}>
                  <span data-combo="mid">
                    <span>{item.label}</span>
                  </span>
                </Toc.Link>
              </Toc.Item>
            ))}
          </Toc.List>
        </Toc.Nav>
      </div>
    </Toc.Root>
  )
}
```
