import type { ComponentType } from 'react'
import { DownloadTrigger } from '@spark/download-trigger/react.tsx'
import { Format } from '@spark/format/react.tsx'
import { Highlight } from '@spark/highlight/react.tsx'
import { PortalSample } from './pages/front-samples.tsx'

export type ComponentEntry = {
  /** Package folder name, e.g. `date-picker`. */
  id: string
  /** Display name, e.g. "Date picker". */
  label: string
  Component: ComponentType
}

/**
 * Every component's `examples/object.tsx`: the same sample Storybook shows under
 * "Compose Object". Adding a package with that file adds it to the canvas pages.
 */
const examples = import.meta.glob<ComponentType>('../packages/*/src/examples/object.tsx', {
  eager: true,
  import: 'default',
})

function labelFor(id: string) {
  const words = id.replace(/-/g, ' ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}

/**
 * Visual utilities without an object example. Providers (environment, locale) wrap the
 * whole playground, and behaviour-only packages (client-only, focus-trap, frame,
 * presence, collection, async-list) have nothing of their own to show.
 */
const utilities: ComponentEntry[] = [
  {
    id: 'format',
    label: 'Format',
    Component: () => (
      <div className="canvas-stack">
        <div>
          <Format value={1234.5} style="currency" currency="EUR" />
        </div>
        <div>
          <Format.Byte value={1048576} unitSystem="binary" />
        </div>
      </div>
    ),
  },
  {
    id: 'highlight',
    label: 'Highlight',
    Component: () => <Highlight text="Components you own" query="own" />,
  },
  {
    id: 'download-trigger',
    label: 'Download trigger',
    Component: () => (
      <DownloadTrigger
        data={'name,role\nAda,Engineer\nGrace,Admiral\n'}
        fileName="team.csv"
        mimeType="text/csv"
        className="spark-button spark-button-secondary"
        data-combo="block"
      >
        Download CSV
      </DownloadTrigger>
    ),
  },
  { id: 'portal', label: 'Portal', Component: PortalSample },
]

export const componentEntries: ComponentEntry[] = [
  ...Object.entries(examples).map(([path, Component]) => {
    const id = path.split('/').at(-4)!
    return { id, label: labelFor(id), Component }
  }),
  ...utilities,
].sort((a, b) => a.label.localeCompare(b.label))
