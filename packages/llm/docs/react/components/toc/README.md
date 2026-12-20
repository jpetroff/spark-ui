# Toc

Navigate document headings via a table of contents. Match links to stable heading IDs.

```tsx
import { Toc } from '{{ui}}/toc'

;<Toc items={[{ value: 'intro', label: 'Intro', depth: 2 }]}>
  <h2 id="intro">Intro</h2>
</Toc>
```

The outline tracks heading targets.

Registry item: `toc-react`. See `guide installation` if missing.
