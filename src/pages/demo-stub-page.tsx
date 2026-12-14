export type DemoStub = {
  path: string
  title: string
  summary: string
  /** Placeholder regions, named for what each will hold once built. */
  sections: { title: string; note: string; wide?: boolean }[]
}

/** Demo interface pages, to be built out later from Spark components. */
export const demoStubs: DemoStub[] = [
  {
    path: '/demo/dashboard',
    title: 'Dashboard',
    summary: 'An overview screen: headline numbers, a trend, and what changed recently.',
    sections: [
      { title: 'Key metrics', note: 'Stat tiles with Format and Progress', wide: true },
      { title: 'Trend', note: 'Chart area with a SegmentGroup range switch', wide: true },
      { title: 'Recent activity', note: 'ListItem rows in a ScrollArea' },
      { title: 'Quick actions', note: 'Buttons, Menu and Dialog' },
    ],
  },
  {
    path: '/demo/settings',
    title: 'Settings',
    summary: 'Account and preference forms grouped into tabs.',
    sections: [
      { title: 'Section navigation', note: 'Vertical Tabs or NavigationMenu' },
      { title: 'Profile form', note: 'Field, Select, Avatar, FileUpload', wide: true },
      { title: 'Notifications', note: 'Switch and Checkbox groups in a Fieldset', wide: true },
      { title: 'Danger zone', note: 'Destructive action behind a Dialog' },
    ],
  },
  {
    path: '/demo/auth',
    title: 'Sign in / Sign up',
    summary: 'Authentication forms and the one-time code step.',
    sections: [
      { title: 'Sign in', note: 'Field, PasswordInput, Checkbox, Button' },
      { title: 'Sign up', note: 'Fields with validation and a Steps indicator' },
      { title: 'Verify code', note: 'PinInput with a resend Timer' },
    ],
  },
  {
    path: '/demo/inbox',
    title: 'Inbox / Data list',
    summary: 'A list with filters next to the selected item’s detail.',
    sections: [
      { title: 'Filters', note: 'Combobox, TagsInput, ToggleGroup' },
      { title: 'List', note: 'Listbox or TreeView with Pagination', wide: true },
      { title: 'Detail', note: 'Splitter pane with the selected item', wide: true },
    ],
  },
]

export function DemoStubPage({ stub }: { stub: DemoStub }) {
  return (
    <main className="stub-page" aria-label={stub.title}>
      <div className="canvas-toolbar">
        <div>
          <h1 className="canvas-toolbar-title">{stub.title}</h1>
          <p className="canvas-toolbar-meta">{stub.summary}</p>
        </div>
        <span className="stub-badge">Stub</span>
      </div>
      <div className="stub-grid">
        {stub.sections.map((section) => (
          <section
            key={section.title}
            className="stub-section"
            data-wide={section.wide || undefined}
            aria-label={section.title}
          >
            <h2>{section.title}</h2>
            <p>{section.note}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
