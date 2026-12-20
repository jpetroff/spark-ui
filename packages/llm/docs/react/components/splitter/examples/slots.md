# Splitter / slots

Supply custom content.

```tsx
import { Splitter } from '{{ui}}/splitter'

export default function SplitterSlots() {
  return (
    <Splitter
      parts={{ root: { style: { blockSize: '12rem' } } }}
      panels={[
        {
          id: 'inbox',
          size: 40,
          content: (
            <ul aria-label="Messages">
              <li>
                <strong>Ada</strong> — Release plan
              </li>
              <li>
                <strong>Alan</strong> — Q3 roadmap
              </li>
            </ul>
          ),
        },
        {
          id: 'message',
          size: 60,
          content: (
            <article>
              <h4>Release plan</h4>
              <p>Ship on Friday.</p>
            </article>
          ),
        },
      ]}
    />
  )
}
```
