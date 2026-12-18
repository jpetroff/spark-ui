import { useMemo, useState, type ReactNode } from 'react'
import { Avatar } from '@spark/avatar/react.tsx'
import { Button } from '@spark/button/react.tsx'
import { Combobox } from '@spark/combobox/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Input } from '@spark/input/react.tsx'
import { Listbox, createListCollection } from '@spark/listbox/react.tsx'
import { Pagination } from '@spark/pagination/react.tsx'
import { ScrollArea } from '@spark/scroll-area/react.tsx'
import { Splitter } from '@spark/splitter/react.tsx'
import { ToggleGroup } from '@spark/toggle-group/react.tsx'
import { icons } from '../icons-tabler.tsx'

/* ─── Sample data ──────────────────────────────────────────────────────────────── */

type FolderId = 'inbox' | 'starred' | 'sent' | 'archive' | 'trash'
type StoredFolder = Exclude<FolderId, 'starred'>
type Status = 'all' | 'unread' | 'starred'

type Message = {
  id: string
  folder: StoredFolder
  from: { name: string; email: string }
  subject: string
  body: string[]
  date: string
  unread: boolean
  starred: boolean
  labels: string[]
}

const folders: { value: FolderId; label: string; icon: ReactNode }[] = [
  { value: 'inbox', label: 'Inbox', icon: icons.inbox },
  { value: 'starred', label: 'Starred', icon: icons.starOutline },
  { value: 'sent', label: 'Sent', icon: icons.send },
  { value: 'archive', label: 'Archive', icon: icons.archive },
  { value: 'trash', label: 'Trash', icon: icons.trash },
]

const labelOptions = [
  { value: 'design', label: 'Design' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'release', label: 'Release' },
  { value: 'billing', label: 'Billing' },
  { value: 'personal', label: 'Personal' },
]
const labelName = Object.fromEntries(labelOptions.map((option) => [option.value, option.label]))

const statusItems = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
  { value: 'starred', label: 'Starred' },
]

const me = { name: 'You', email: 'you@spark.test' }

/** Fixed "now" so the sample dates read the same on every visit. */
const NOW = new Date('2026-12-15T10:30:00')

function at(daysAgo: number, time: string) {
  const day = new Date(NOW)
  day.setDate(day.getDate() - daysAgo)
  return `${day.toISOString().slice(0, 10)}T${time}:00`
}

function message(
  id: number,
  folder: StoredFolder,
  from: Message['from'],
  subject: string,
  date: string,
  body: string[],
  extra: Partial<Pick<Message, 'unread' | 'starred' | 'labels'>> = {},
): Message {
  return {
    id: `m${id}`,
    folder,
    from,
    subject,
    body,
    date,
    unread: false,
    starred: false,
    labels: [],
    ...extra,
  }
}

const people = {
  mara: { name: 'Mara Okafor', email: 'mara@lumen.test' },
  theo: { name: 'Theo Lindqvist', email: 'theo@lumen.test' },
  priya: { name: 'Priya Raman', email: 'priya@lumen.test' },
  jonas: { name: 'Jonas Becker', email: 'jonas@lumen.test' },
  ines: { name: 'Inês Carvalho', email: 'ines@lumen.test' },
  billing: { name: 'Billing', email: 'billing@cloudhost.test' },
  sam: { name: 'Sam Whitfield', email: 'sam@lumen.test' },
  aiko: { name: 'Aiko Tanaka', email: 'aiko@lumen.test' },
  lena: { name: 'Lena Varga', email: 'lena@example.test' },
  ci: { name: 'Build bot', email: 'ci@lumen.test' },
}

const initialMessages: Message[] = [
  message(
    1,
    'inbox',
    people.mara,
    'Density tokens: final review',
    at(0, '09:42'),
    [
      'Hi all,',
      'The sm and lg density profiles are ready for a last look. Row heights now follow --size-row-min everywhere, so Menu, Select and Listbox rows line up with buttons at every size.',
      'Could you check the Combobox popup at lg before Thursday? That is the one place I am still unsure about.',
      'Thanks, Mara',
    ],
    { unread: true, starred: true, labels: ['design'] },
  ),
  message(
    2,
    'inbox',
    people.ci,
    'Build #2481 passed on main',
    at(0, '08:15'),
    [
      'All 1,204 checks passed in 6m 12s.',
      'Storybook was rebuilt and the registry was regenerated. No visual changes were detected.',
    ],
    { unread: true, labels: ['engineering'] },
  ),
  message(
    3,
    'inbox',
    people.theo,
    'Splitter keyboard resizing',
    at(0, '07:58'),
    [
      'I noticed the splitter handle moves 10% per arrow press. That feels large on wide screens.',
      'Would keyboardResizeBy: 2 be a better default for the playground demos? Happy to open a pull request.',
    ],
    { unread: true, labels: ['engineering'] },
  ),
  message(
    4,
    'inbox',
    people.priya,
    'Release notes for 0.9 — draft',
    at(1, '17:20'),
    [
      'Draft notes are in the shared doc. Highlights: Listbox gained checkbox rows, Pagination got an ellipsis icon slot, and Toast has a new store renderer.',
      'Please add anything I missed for your components by tomorrow noon.',
    ],
    { starred: true, labels: ['release'] },
  ),
  message(
    5,
    'inbox',
    people.billing,
    'Your December invoice is ready',
    at(1, '11:03'),
    [
      'Invoice INV-20261201 for €142.80 is now available.',
      'It will be charged to the card ending 4412 on 20 December.',
    ],
    { labels: ['billing'] },
  ),
  message(
    6,
    'inbox',
    people.jonas,
    'Default theme contrast pass',
    at(1, '09:47'),
    [
      'I ran the default theme through the contrast checker. Two tokens fail at small sizes: --color-text-secondary on layer-2 and the placeholder text.',
      'Proposed fixes are attached as a patch. Nothing else changes.',
    ],
    { unread: true, labels: ['design'] },
  ),
  message(
    7,
    'inbox',
    people.ines,
    'Lunch on Friday?',
    at(2, '13:12'),
    [
      'The new place by the station finally opened. Friday at 12:30?',
      'I can book a table for four if Sam and Aiko are in.',
    ],
    { labels: ['personal'] },
  ),
  message(
    8,
    'inbox',
    people.sam,
    'Combobox empty state copy',
    at(2, '10:31'),
    [
      '"No results" reads a bit flat in the settings search. Could the demo use "Nothing matches that search" instead?',
      'Not a blocker, just a thought for the inbox demo too.',
    ],
    { labels: ['design'] },
  ),
  message(
    9,
    'inbox',
    people.aiko,
    'Svelte parity for TagsInput',
    at(3, '16:44'),
    [
      'The Svelte TagsInput still misses the delimiter option. I have a branch that adds it and the matching story.',
      'Tests pass locally; CI is queued.',
    ],
    { labels: ['engineering'] },
  ),
  message(
    10,
    'inbox',
    people.ci,
    'Build #2477 failed on feat/date-input',
    at(3, '14:02'),
    [
      'Typecheck failed in packages/date-input/src/react.tsx (2 errors).',
      'Open the run for the full log.',
    ],
    { labels: ['engineering'] },
  ),
  message(
    11,
    'inbox',
    people.mara,
    'Icon set: Tabler vs Line Awesome',
    at(4, '12:18'),
    [
      'We now ship both icon sets in the playground with the same keys. I would like to make Tabler the default in Storybook as well.',
      'Any objections before I flip it?',
    ],
    { starred: true, labels: ['design'] },
  ),
  message(
    12,
    'inbox',
    people.lena,
    'Question about the registry',
    at(5, '18:05'),
    [
      'Hello! I am trying the shadcn registry in a Next.js app. Do distributed components expect Tailwind 4, or does plain CSS work too?',
      'Thanks for the great work.',
    ],
    { unread: true },
  ),
  message(
    13,
    'inbox',
    people.priya,
    'Freeze for 0.9 starts Monday',
    at(6, '09:00'),
    [
      'Reminder: feature freeze for 0.9 starts Monday. Bug fixes and docs only after that.',
      'The release itself is planned for the 22nd.',
    ],
    { labels: ['release'] },
  ),
  message(
    14,
    'inbox',
    people.theo,
    'Notes from the a11y session',
    at(7, '15:36'),
    [
      'Main takeaways: every icon-only button needs an aria-label, listbox content should keep a visible focus ring, and the toast region needs a better name.',
      'I filed issues for each and tagged them a11y.',
    ],
    { labels: ['engineering'] },
  ),
  message(
    15,
    'inbox',
    people.jonas,
    'Pagination at sm density',
    at(8, '11:50'),
    [
      'At sm density the page buttons are 24px. Is that too small for touch? We could keep a 32px hit area with an invisible inset.',
    ],
    { labels: ['design'] },
  ),
  message(
    16,
    'inbox',
    people.ines,
    'Photos from the offsite',
    at(9, '20:14'),
    ['Uploaded everything to the shared album. The boat trip ones came out great!'],
    { labels: ['personal'] },
  ),
  message(
    17,
    'inbox',
    people.billing,
    'Payment received — thank you',
    at(12, '08:00'),
    ['We received your payment of €138.20 for November. No action is needed.'],
    { labels: ['billing'] },
  ),
  message(
    18,
    'inbox',
    people.aiko,
    'Storybook 11 upgrade done',
    at(14, '17:45'),
    [
      'Storybook is on 11.0.5 now. Docs tools work, and the a11y addon runs on every story.',
      'Ping me if anything looks off.',
    ],
    { labels: ['engineering', 'release'] },
  ),
  message(19, 'inbox', people.sam, 'Welcome to the team channel', at(20, '10:00'), [
    'Glad to have you here. The pinned post has links to the playground, Storybook and the registry.',
  ]),
  message(
    20,
    'sent',
    { ...me },
    'Re: Density tokens: final review',
    at(0, '10:05'),
    ['Looks good at sm and default. I will check lg this afternoon and report back.'],
    { labels: ['design'] },
  ),
  message(
    21,
    'sent',
    { ...me },
    'Re: Lunch on Friday?',
    at(2, '13:40'),
    ['Count me in. 12:30 works.'],
    { labels: ['personal'] },
  ),
  message(
    22,
    'sent',
    { ...me },
    'Inbox demo plan',
    at(4, '09:12'),
    [
      'Plan for the inbox demo: folders on the left, a filtered list with pagination in the middle and the reader on the right, all in one Splitter.',
    ],
    { labels: ['engineering'] },
  ),
  message(
    23,
    'archive',
    people.priya,
    '0.8 retrospective',
    at(30, '16:00'),
    ['Thanks everyone for the retro. Action items are in the tracker.'],
    { labels: ['release'] },
  ),
  message(
    24,
    'archive',
    people.billing,
    'Your October invoice is ready',
    at(45, '11:03'),
    ['Invoice INV-20261001 for €131.40 is now available.'],
    { labels: ['billing'] },
  ),
  message(25, 'trash', people.lena, 'Newsletter: component libraries roundup', at(10, '07:30'), [
    'This month: headless primitives, density systems and why everyone is writing registries.',
  ]),
]

/* ─── Formatting ───────────────────────────────────────────────────────────────── */

const timeFormat = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' })
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })
const fullFormat = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

function shortDate(iso: string) {
  const date = new Date(iso)
  return date.toDateString() === NOW.toDateString()
    ? timeFormat.format(date)
    : dayFormat.format(date)
}

/* ─── Filtering ────────────────────────────────────────────────────────────────── */

const PAGE_SIZE = 8

function inFolder(item: Message, folder: FolderId) {
  return folder === 'starred' ? item.starred && item.folder !== 'trash' : item.folder === folder
}

function matches(item: Message, query: string, status: Status, labels: string[]) {
  if (status === 'unread' && !item.unread) return false
  if (status === 'starred' && !item.starred) return false
  if (labels.length && !labels.some((label) => item.labels.includes(label))) return false
  if (!query) return true
  const haystack = [item.subject, item.from.name, item.from.email, ...item.body]
    .join(' ')
    .toLowerCase()
  return haystack.includes(query.toLowerCase())
}

/* ─── Page ─────────────────────────────────────────────────────────────────────── */

/** Inbox / data list demo: folders, a filtered and paged list, and the selected message. */
export function InboxPage() {
  // The first message opens with the page, so it starts read.
  const [messages, setMessages] = useState(() =>
    initialMessages.map((item) => (item.id === 'm1' ? { ...item, unread: false } : item)),
  )
  const [folder, setFolder] = useState<FolderId>('inbox')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<Status>('all')
  const [labels, setLabels] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState<string | undefined>('m1')

  const visible = useMemo(
    () =>
      messages
        .filter((item) => inFolder(item, folder) && matches(item, query.trim(), status, labels))
        .sort((a, b) => b.date.localeCompare(a.date)),
    [messages, folder, query, status, labels],
  )
  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const pageItems = visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
  const selected = messages.find((item) => item.id === selectedId)

  /** Filters start the list again from its first page. */
  function refilter<T>(set: (value: T) => void) {
    return (value: T) => {
      set(value)
      setPage(1)
    }
  }

  function update(id: string, change: Partial<Message>) {
    setMessages((list) => list.map((item) => (item.id === id ? { ...item, ...change } : item)))
  }

  function open(id: string) {
    setSelectedId(id)
    update(id, { unread: false })
  }

  /** Moves a message out of the current view and selects its neighbour. */
  function move(id: string, to: StoredFolder) {
    const index = visible.findIndex((item) => item.id === id)
    const next = visible[index + 1] ?? visible[index - 1]
    update(id, { folder: to })
    setSelectedId(next && next.id !== id ? next.id : undefined)
  }

  const filtered = query.trim() !== '' || status !== 'all' || labels.length > 0

  function clearFilters() {
    setQuery('')
    setStatus('all')
    setLabels([])
    setPage(1)
  }

  const unreadIn = (id: FolderId) =>
    messages.filter((item) => inFolder(item, id) && item.unread).length

  return (
    <main className="inbox-page" aria-label="Inbox demo">
      <div className="canvas-toolbar">
        <div>
          <h1 className="canvas-toolbar-title">Inbox</h1>
          <p className="canvas-toolbar-meta">
            Folders, a filtered and paged message list, and the selected message, in one Splitter.
          </p>
        </div>
      </div>

      <div className="inbox-filters" role="search" aria-label="Filter messages">
        <Field label="Search">
          <Input
            type="search"
            placeholder="Subject, sender or text"
            startIcon={icons.search}
            clearable
            clearLabel="Clear search"
            value={query}
            onChange={(event) => refilter(setQuery)(event.currentTarget.value)}
          />
        </Field>
        <Field label="Labels">
          <Combobox
            items={labelOptions}
            placeholder={
              labels.length ? labels.map((label) => labelName[label]).join(', ') : 'Any label'
            }
            emptyText="No label matches"
            itemControl="checkbox"
            parts={{
              root: {
                multiple: true,
                openOnClick: true,
                value: labels,
                onValueChange: (details) => refilter(setLabels)(details.value),
              },
            }}
          />
        </Field>
        <div className="inbox-status">
          <span className="inbox-status-label" aria-hidden="true">
            Show
          </span>
          <ToggleGroup
            label="Show"
            items={statusItems}
            parts={{
              root: {
                value: [status],
                deselectable: false,
                onValueChange: (details) => {
                  const next = details.value[0] as Status | undefined
                  if (next) refilter(setStatus)(next)
                },
              },
            }}
          />
        </div>
      </div>

      {/* Ark sizes the splitter root to 100% of its parent, so the frame sets the height. */}
      <div className="inbox-frame">
        <Splitter
          resizeLabel="Resize inbox panes"
          parts={{ root: { className: 'inbox-splitter' }, panel: { className: 'inbox-pane' } }}
          panels={[
            {
              id: 'folders',
              size: 18,
              minSize: 12,
              maxSize: 30,
              content: (
                <FolderList
                  value={folder}
                  unread={unreadIn}
                  onChange={(next) => {
                    refilter(setFolder)(next)
                    setSelectedId(undefined)
                  }}
                />
              ),
            },
            {
              id: 'list',
              size: 37,
              minSize: 25,
              content: (
                <section className="inbox-list-pane" aria-label="Messages">
                  <header className="inbox-pane-header">
                    <h2>{folders.find((item) => item.value === folder)?.label}</h2>
                    <span>
                      {visible.length === 0
                        ? 'No messages'
                        : `${(currentPage - 1) * PAGE_SIZE + 1}–${(currentPage - 1) * PAGE_SIZE + pageItems.length} of ${visible.length}`}
                    </span>
                  </header>
                  <ScrollArea
                    parts={{
                      root: { className: 'inbox-scroll' },
                      viewport: { 'aria-label': 'Message list' },
                      content: { className: 'inbox-scroll-content' },
                    }}
                  >
                    {pageItems.length ? (
                      <MessageList items={pageItems} value={selectedId} onSelect={open} />
                    ) : (
                      <div className="inbox-empty">
                        <p>
                          {filtered
                            ? 'Nothing here matches these filters.'
                            : 'This folder is empty.'}
                        </p>
                        {filtered && (
                          <Button
                            parts={{
                              button: { variant: 'outline', size: 'sm', onClick: clearFilters },
                            }}
                          >
                            Clear filters
                          </Button>
                        )}
                      </div>
                    )}
                  </ScrollArea>
                  {pageCount > 1 && (
                    <footer className="inbox-pane-footer">
                      <Pagination
                        label="Message pages"
                        parts={{
                          root: {
                            count: visible.length,
                            pageSize: PAGE_SIZE,
                            page: currentPage,
                            siblingCount: 0,
                            onPageChange: (details) => setPage(details.page),
                          },
                        }}
                      />
                    </footer>
                  )}
                </section>
              ),
            },
            {
              id: 'detail',
              size: 45,
              minSize: 30,
              content: selected ? (
                <MessageDetail
                  item={selected}
                  onStar={() => update(selected.id, { starred: !selected.starred })}
                  onUnread={() => update(selected.id, { unread: true })}
                  onArchive={() => move(selected.id, 'archive')}
                  onTrash={() => move(selected.id, 'trash')}
                  onRestore={() => move(selected.id, 'inbox')}
                />
              ) : (
                <div className="inbox-placeholder">
                  <span data-slot="icon" aria-hidden="true">
                    {icons.mail}
                  </span>
                  <p>Select a message to read it.</p>
                </div>
              ),
            },
          ]}
        />
      </div>
    </main>
  )
}

/* ─── Folders ──────────────────────────────────────────────────────────────────── */

const folderCollection = createListCollection({ items: folders })

function FolderList({
  value,
  unread,
  onChange,
}: {
  value: FolderId
  unread: (folder: FolderId) => number
  onChange: (folder: FolderId) => void
}) {
  return (
    <nav className="inbox-folders" aria-label="Folders">
      <Listbox.Root
        collection={folderCollection}
        value={[value]}
        onValueChange={(details) => {
          const next = details.value[0] as FolderId | undefined
          if (next) onChange(next)
        }}
      >
        <Listbox.Label className="inbox-pane-heading">Folders</Listbox.Label>
        <Listbox.Content className="inbox-listbox">
          {folderCollection.items.map((item) => {
            const count = item.value === 'sent' || item.value === 'trash' ? 0 : unread(item.value)
            return (
              <Listbox.Item key={item.value} item={item} data-combo="block">
                <span data-combo="leading">
                  <span data-slot="icon" aria-hidden="true">
                    {item.icon}
                  </span>
                </span>
                <span data-combo="mid">
                  <Listbox.ItemText>{item.label}</Listbox.ItemText>
                </span>
                {count > 0 && (
                  <span data-combo="trailing" className="inbox-count">
                    {count}
                    <span className="spark-visually-hidden"> unread</span>
                  </span>
                )}
              </Listbox.Item>
            )
          })}
        </Listbox.Content>
      </Listbox.Root>
    </nav>
  )
}

/* ─── Message list ─────────────────────────────────────────────────────────────── */

/** Row name for assistive tech: the avatar initials and preview would only add noise. */
function rowLabel(item: Message) {
  return [
    item.unread && 'Unread',
    item.starred && 'Starred',
    item.folder === 'sent' ? 'To team' : `From ${item.from.name}`,
    item.subject,
    shortDate(item.date),
  ]
    .filter(Boolean)
    .join(', ')
}

function MessageList({
  items,
  value,
  onSelect,
}: {
  items: Message[]
  value: string | undefined
  onSelect: (id: string) => void
}) {
  const collection = useMemo(
    () =>
      createListCollection({
        items: items.map((item) => ({ ...item, value: item.id, label: item.subject })),
      }),
    [items],
  )
  return (
    <Listbox.Root
      collection={collection}
      value={value ? [value] : []}
      onValueChange={(details) => {
        const next = details.value[0]
        if (next) onSelect(next)
      }}
    >
      <Listbox.Content className="inbox-listbox inbox-messages" aria-label="Messages">
        {collection.items.map((item) => (
          <Listbox.Item
            key={item.value}
            item={item}
            data-combo="block"
            className="inbox-row"
            data-unread={item.unread || undefined}
            aria-label={rowLabel(item)}
          >
            <span data-combo="leading">
              <Avatar name={item.from.name} />
            </span>
            <span className="inbox-row-text">
              <span className="inbox-row-top">
                <span className="inbox-row-from">
                  {item.folder === 'sent' ? 'To: team' : item.from.name}
                </span>
                <time dateTime={item.date}>{shortDate(item.date)}</time>
              </span>
              <Listbox.ItemText className="inbox-row-subject">{item.subject}</Listbox.ItemText>
              <span className="inbox-row-preview">{item.body.join(' ')}</span>
            </span>
            <span className="inbox-row-marks" aria-hidden="true">
              {item.unread && <span className="inbox-dot" />}
              {item.starred && (
                <span data-slot="icon" className="inbox-star">
                  {icons.star}
                </span>
              )}
            </span>
          </Listbox.Item>
        ))}
      </Listbox.Content>
    </Listbox.Root>
  )
}

/* ─── Reader ───────────────────────────────────────────────────────────────────── */

function MessageDetail({
  item,
  onStar,
  onUnread,
  onArchive,
  onTrash,
  onRestore,
}: {
  item: Message
  onStar: () => void
  onUnread: () => void
  onArchive: () => void
  onTrash: () => void
  onRestore: () => void
}) {
  const away = item.folder === 'archive' || item.folder === 'trash'
  return (
    <article className="inbox-detail" aria-labelledby="inbox-detail-subject">
      <div className="inbox-actions" role="toolbar" aria-label="Message actions">
        <Button
          icon={item.starred ? icons.star : icons.starOutline}
          parts={{
            button: {
              variant: 'ghost',
              size: 'sm',
              'aria-label': 'Star',
              'aria-pressed': item.starred,
              onClick: onStar,
            },
          }}
        />
        <Button
          icon={icons.mailOpen}
          parts={{
            button: {
              variant: 'ghost',
              size: 'sm',
              'aria-label': 'Mark as unread',
              disabled: item.unread,
              onClick: onUnread,
            },
          }}
        />
        {away ? (
          <Button
            icon={icons.restore}
            parts={{ button: { variant: 'ghost', size: 'sm', onClick: onRestore } }}
          >
            Move to Inbox
          </Button>
        ) : (
          <Button
            icon={icons.archive}
            parts={{ button: { variant: 'ghost', size: 'sm', onClick: onArchive } }}
          >
            Archive
          </Button>
        )}
        {item.folder !== 'trash' && (
          <Button
            icon={icons.trash}
            parts={{ button: { variant: 'ghost', size: 'sm', onClick: onTrash } }}
          >
            Delete
          </Button>
        )}
      </div>

      <header className="inbox-detail-header">
        <h2 id="inbox-detail-subject">{item.subject}</h2>
        {item.labels.length > 0 && (
          <ul className="inbox-labels" aria-label="Labels">
            {item.labels.map((label) => (
              <li key={label}>
                <span data-slot="icon" aria-hidden="true">
                  {icons.tag}
                </span>
                {labelName[label] ?? label}
              </li>
            ))}
          </ul>
        )}
        <div className="inbox-sender">
          <Avatar name={item.from.name} />
          <div>
            <strong>{item.from.name}</strong> <span>&lt;{item.from.email}&gt;</span>
            <div className="inbox-sender-meta">
              to {item.folder === 'sent' ? 'team@lumen.test' : 'me'} ·{' '}
              <time dateTime={item.date}>{fullFormat.format(new Date(item.date))}</time>
            </div>
          </div>
        </div>
      </header>

      <div className="inbox-body">
        {item.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  )
}
