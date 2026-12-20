# Splitter / parts

Customize individual parts.

```tsx
import { Splitter } from '{{ui}}/splitter'

export default function SplitterParts() {
  return (
    <Splitter.Root
      panels={[{ id: 'files', minSize: 20 }, { id: 'editor' }]}
      defaultSize={[30, 70]}
      style={{ blockSize: '12rem' }}
    >
      <Splitter.Panel id="files">
        <nav aria-label="Files">
          <ul>
            <li>index.ts</li>
            <li>styles.css</li>
          </ul>
        </nav>
      </Splitter.Panel>
      <Splitter.ResizeTrigger id="files:editor" aria-label="Resize file tree">
        <Splitter.ResizeTriggerIndicator />
      </Splitter.ResizeTrigger>
      <Splitter.Panel id="editor">
        <pre>export const answer = 42</pre>
      </Splitter.Panel>
    </Splitter.Root>
  )
}
```
