import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { Button } from '@spark/button/react.tsx'
import { Dialog } from '@spark/dialog/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Format } from '@spark/format/react.tsx'
import { Input } from '@spark/input/react.tsx'
import { ListItem } from '@spark/list-item/react.tsx'
import { Menu } from '@spark/menu/react.tsx'
import { Progress } from '@spark/progress/react.tsx'
import { ScrollArea } from '@spark/scroll-area/react.tsx'
import { SegmentGroup } from '@spark/segment-group/react.tsx'
import { Select } from '@spark/select/react.tsx'
import { Toast, createToaster } from '@spark/toast/react.tsx'
import { icons } from '../icons-tabler.tsx'

/* ─── Sample data ──────────────────────────────────────────────────────────────────
 * Generated, not measured: a seeded random walk so every visit draws the same figures.
 * The page says so in its header and the chart's subtitle. */

type Day = { date: Date; users: number; revenue: number; signups: number; visits: number }

const HISTORY = 180

function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }
}

function makeDays(): Day[] {
  const random = seeded(7)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const days: Day[] = []
  let level = 3200
  for (let index = HISTORY - 1; index >= 0; index--) {
    const date = new Date(today)
    date.setDate(today.getDate() - index)
    const weekend = date.getDay() === 0 || date.getDay() === 6
    level = level * (1 + (random() - 0.46) * 0.04) + 4
    const users = Math.round(level * (weekend ? 0.78 : 1) * (0.96 + random() * 0.08))
    const visits = Math.round(users * (2.6 + random() * 0.5))
    const signups = Math.round(visits * (0.028 + random() * 0.012))
    const revenue = Math.round(signups * (34 + random() * 18))
    days.push({ date, users, revenue, signups, visits })
  }
  return days
}

const ranges = [
  { value: '7', label: '7 days' },
  { value: '30', label: '30 days' },
  { value: '90', label: '90 days' },
]

const STORAGE_USED = 37.4 * 1024 ** 3
const STORAGE_PLAN = 50 * 1024 ** 3

type Activity = { id: string; icon: ReactNode; label: string; who: string; at: Date }

function minutesAgo(minutes: number) {
  return new Date(Date.now() - minutes * 60_000)
}

const initialActivity: Activity[] = [
  {
    id: 'a1',
    icon: icons.check,
    label: 'Release 0.9 deployed',
    who: 'Build bot',
    at: minutesAgo(12),
  },
  {
    id: 'a2',
    icon: icons.comment,
    label: 'Commented on “Density tokens”',
    who: 'Mara Okafor',
    at: minutesAgo(38),
  },
  {
    id: 'a3',
    icon: icons.user,
    label: 'Joined the Design team',
    who: 'Aiko Tanaka',
    at: minutesAgo(95),
  },
  {
    id: 'a4',
    icon: icons.creditCard,
    label: 'Invoice INV-20261201 paid',
    who: 'Billing',
    at: minutesAgo(180),
  },
  {
    id: 'a5',
    icon: icons.folder,
    label: 'Created project “Loading states”',
    who: 'Jonas Becker',
    at: minutesAgo(320),
  },
  {
    id: 'a6',
    icon: icons.pen,
    label: 'Edited the onboarding checklist',
    who: 'Priya Raman',
    at: minutesAgo(600),
  },
  {
    id: 'a7',
    icon: icons.bell,
    label: 'Usage alert: storage above 70%',
    who: 'System',
    at: minutesAgo(1300),
  },
  {
    id: 'a8',
    icon: icons.code,
    label: 'Opened pull request #412',
    who: 'Theo Lindqvist',
    at: minutesAgo(2000),
  },
  {
    id: 'a9',
    icon: icons.folder,
    label: 'Archived project “Spring site”',
    who: 'Sam Whitfield',
    at: minutesAgo(3100),
  },
]

const templates = [
  { value: 'blank', label: 'Blank project' },
  { value: 'marketing', label: 'Marketing site' },
  { value: 'dashboard', label: 'Analytics dashboard' },
  { value: 'docs', label: 'Documentation' },
]

/* ─── Page ─────────────────────────────────────────────────────────────────────── */

/** Dashboard demo: stat tiles, a trend chart, recent activity and quick actions. */
export function DashboardPage() {
  const [toaster] = useState(() => createToaster({ placement: 'bottom-end' }))
  const days = useMemo(makeDays, [])
  const [range, setRange] = useState(30)
  const [activity, setActivity] = useState(initialActivity)

  const current = days.slice(-range)
  const previous = days.slice(-2 * range, -range)
  const sum = (list: Day[], key: keyof Omit<Day, 'date'>) =>
    list.reduce((total, day) => total + day[key], 0)
  const rate = (list: Day[]) => sum(list, 'signups') / sum(list, 'visits')

  const stats = {
    revenue: [sum(current, 'revenue'), sum(previous, 'revenue')],
    users: [sum(current, 'users') / range, sum(previous, 'users') / range],
    conversion: [rate(current), rate(previous)],
  } as const

  function downloadCsv() {
    const rows = [
      'date,active_users,visits,signups,revenue_eur',
      ...current.map((day) =>
        [isoDay(day.date), day.users, day.visits, day.signups, day.revenue].join(','),
      ),
    ]
    const url = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `dashboard-last-${range}-days.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  async function copySummary() {
    const text = [
      `Last ${range} days (sample data)`,
      `Revenue: €${Math.round(stats.revenue[0]).toLocaleString('en-GB')}`,
      `Daily active users: ${Math.round(stats.users[0]).toLocaleString('en-GB')}`,
      `Conversion: ${(stats.conversion[0] * 100).toFixed(1)}%`,
    ].join('\n')
    try {
      await navigator.clipboard.writeText(text)
      toaster.create({ title: 'Summary copied', type: 'success' })
    } catch {
      toaster.create({
        title: 'Could not copy',
        description: 'The browser blocked clipboard access.',
        type: 'error',
      })
    }
  }

  return (
    <main className="dashboard-page" aria-label="Dashboard demo">
      <div className="canvas-toolbar">
        <div>
          <h1 className="canvas-toolbar-title">Dashboard</h1>
          <p className="canvas-toolbar-meta">
            Headline numbers, a trend, and what changed recently. All figures are generated sample
            data.
          </p>
        </div>
      </div>

      <div className="dashboard-filters" role="group" aria-label="Filters">
        <span className="dashboard-filter-label" id="dashboard-range-label">
          Period
        </span>
        <SegmentGroup
          items={ranges}
          parts={{
            root: {
              'aria-labelledby': 'dashboard-range-label',
              orientation: 'horizontal',
              value: String(range),
              onValueChange: (details) => details.value && setRange(Number(details.value)),
            },
          }}
        />
        <span className="dashboard-filter-note">
          {dayFormat.format(current[0]!.date)} – {dayFormat.format(current.at(-1)!.date)}
        </span>
      </div>

      <section className="dashboard-stats" aria-label="Key metrics">
        <StatTile
          label="Revenue"
          value={
            <Format value={stats.revenue[0]} style="currency" currency="EUR" notation="compact" />
          }
          delta={stats.revenue}
          range={range}
        />
        <StatTile
          label="Daily active users, average"
          value={<Format value={stats.users[0]} maximumFractionDigits={0} />}
          delta={stats.users}
          range={range}
        />
        <StatTile
          label="Conversion rate"
          value={
            <Format
              value={stats.conversion[0]}
              style="percent"
              minimumFractionDigits={1}
              maximumFractionDigits={1}
            />
          }
          delta={stats.conversion}
          range={range}
        />
        <div className="dashboard-tile">
          <span className="dashboard-tile-label">Storage</span>
          <span className="dashboard-tile-value">
            <Format.Byte value={STORAGE_USED} unitSystem="binary" />
          </span>
          <Progress
            label={
              <>
                of <Format.Byte value={STORAGE_PLAN} unitSystem="binary" /> plan
              </>
            }
            parts={{
              root: {
                value: Math.round((STORAGE_USED / STORAGE_PLAN) * 100),
                className: 'dashboard-meter',
              },
            }}
          />
        </div>
      </section>

      <div className="dashboard-grid">
        <section className="dashboard-card dashboard-trend" aria-labelledby="dashboard-trend-title">
          <TrendCard days={current} range={range} />
        </section>

        <section className="dashboard-card" aria-labelledby="dashboard-actions-title">
          <h2 id="dashboard-actions-title" className="dashboard-card-title">
            Quick actions
          </h2>
          <div className="dashboard-actions">
            <NewProjectDialog
              onCreate={(name, template) => {
                setActivity((list) => [
                  {
                    id: `new-${Date.now()}`,
                    icon: icons.plus,
                    label: `Created project “${name}”`,
                    who: `You · ${templates.find((item) => item.value === template)?.label}`,
                    at: new Date(),
                  },
                  ...list,
                ])
                toaster.create({ title: 'Project created', description: name, type: 'success' })
              }}
            />
            <Menu
              trigger={
                <Button
                  variant="outline"
                  icon={icons.file}
                  endIcon={<Menu.Indicator>{icons.caret}</Menu.Indicator>}
                >
                  Export
                </Button>
              }
              items={[
                {
                  value: 'csv',
                  label: 'Download CSV',
                  description: `Last ${range} days, one row per day`,
                },
                { value: 'copy', label: 'Copy summary', icon: icons.copy },
              ]}
              parts={{
                root: {
                  onSelect: (details) => {
                    if (details.value === 'csv') downloadCsv()
                    if (details.value === 'copy') void copySummary()
                  },
                },
              }}
            />
          </div>
          <p className="dashboard-card-note">
            New projects show up in recent activity. Exports cover the selected period.
          </p>
        </section>

        <section
          className="dashboard-card dashboard-activity"
          aria-labelledby="dashboard-activity-title"
        >
          <h2 id="dashboard-activity-title" className="dashboard-card-title">
            Recent activity
          </h2>
          <ScrollArea
            parts={{
              root: { className: 'dashboard-scroll' },
              viewport: { 'aria-labelledby': 'dashboard-activity-title', tabIndex: 0 },
              content: { className: 'dashboard-scroll-content' },
            }}
          >
            <ul className="dashboard-activity-list">
              {activity.map((item) => (
                <li key={item.id}>
                  <ListItem
                    icon={item.icon}
                    label={item.label}
                    description={
                      <>
                        {item.who} · <Format.RelativeTime value={item.at} numeric="auto" />
                      </>
                    }
                  />
                </li>
              ))}
            </ul>
          </ScrollArea>
        </section>
      </div>

      <Toast toaster={toaster} parts={{ toaster: { label: 'Dashboard notifications' } }} />
    </main>
  )
}

/* ─── Stat tile ────────────────────────────────────────────────────────────────── */

function StatTile({
  label,
  value,
  delta: [now, before],
  range,
}: {
  label: string
  value: ReactNode
  delta: readonly [number, number]
  range: number
}) {
  const change = before ? (now - before) / before : 0
  const direction = Math.abs(change) < 0.0005 ? 'flat' : change > 0 ? 'up' : 'down'
  return (
    <div className="dashboard-tile">
      <span className="dashboard-tile-label">{label}</span>
      <span className="dashboard-tile-value">{value}</span>
      <span className="dashboard-delta" data-direction={direction}>
        <span aria-hidden="true">
          {direction === 'up' ? '▲' : direction === 'down' ? '▼' : '■'}
        </span>
        <span className="spark-visually-hidden">
          {direction === 'up' ? 'Up' : direction === 'down' ? 'Down' : 'No change'}
        </span>
        <Format value={change} style="percent" signDisplay="exceptZero" maximumFractionDigits={1} />
        <span className="dashboard-delta-period">vs previous {range} days</span>
      </span>
    </div>
  )
}

/* ─── Trend chart ──────────────────────────────────────────────────────────────── */

const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })
const longDayFormat = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})
const numberFormat = new Intl.NumberFormat('en-GB')
const compactFormat = new Intl.NumberFormat('en-GB', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

function isoDay(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

/** Clean axis steps: 1, 2 or 5 times a power of ten, about four of them. */
function niceTicks(max: number, count = 4) {
  const raw = max / count
  const power = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 5, 10].map((factor) => factor * power).find((candidate) => candidate >= raw)!
  const top = Math.ceil(max / step) * step
  return Array.from({ length: Math.round(top / step) + 1 }, (_, index) => index * step)
}

/** The chart fills its box, which the card layout sizes; the SVG never sizes the box itself. */
function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [size, setSize] = useState({ width: 640, height: MIN_HEIGHT })
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => {
      if (entry)
        setSize({
          width: entry.contentRect.width,
          height: Math.max(MIN_HEIGHT, entry.contentRect.height),
        })
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return [ref, size] as const
}

function TrendCard({ days, range }: { days: Day[]; range: number }) {
  const [showTable, setShowTable] = useState(false)
  const tableId = useId()
  return (
    <>
      <header className="dashboard-card-header">
        <div>
          <h2 id="dashboard-trend-title" className="dashboard-card-title">
            Daily active users
          </h2>
          <p className="dashboard-card-note">Last {range} days · sample data</p>
        </div>
        <Button
          icon={icons.list}
          parts={{
            button: {
              variant: 'ghost',
              size: 'sm',
              'aria-pressed': showTable,
              'aria-controls': tableId,
              onClick: () => setShowTable((value) => !value),
            },
          }}
        >
          {showTable ? 'Hide table' : 'Show table'}
        </Button>
      </header>
      <TrendChart days={days} />
      <div id={tableId} hidden={!showTable} className="dashboard-table-wrap">
        <table className="dashboard-table">
          <caption className="spark-visually-hidden">Daily active users, last {range} days</caption>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Active users</th>
            </tr>
          </thead>
          <tbody>
            {days
              .slice()
              .reverse()
              .map((day) => (
                <tr key={day.date.getTime()}>
                  <th scope="row">{longDayFormat.format(day.date)}</th>
                  <td>{numberFormat.format(day.users)}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

const MIN_HEIGHT = 240
const PAD = { top: 16, right: 56, bottom: 28, left: 48 }

function TrendChart({ days }: { days: Day[] }) {
  const [ref, { width, height: HEIGHT }] = useSize<HTMLDivElement>()
  const [active, setActive] = useState<number>()
  const plotW = Math.max(120, width - PAD.left - PAD.right)
  const plotH = HEIGHT - PAD.top - PAD.bottom
  const ticks = niceTicks(Math.max(...days.map((day) => day.users)))
  const top = ticks.at(-1)!
  const x = (index: number) =>
    PAD.left + (days.length === 1 ? 0 : (index / (days.length - 1)) * plotW)
  const y = (value: number) => PAD.top + plotH - (value / top) * plotH

  const line = days.map((day, index) => `${index ? 'L' : 'M'}${x(index)},${y(day.users)}`).join('')
  const area = `${line}L${x(days.length - 1)},${y(0)}L${x(0)},${y(0)}Z`
  const labelEvery = Math.ceil(days.length / Math.max(2, Math.floor(plotW / 90)))
  const xTicks = days
    .map((day, index) => ({ day, index }))
    .filter(({ index }) => (days.length - 1 - index) % labelEvery === 0)

  const last = days.length - 1
  const shown = active ?? undefined
  const point = shown === undefined ? undefined : days[shown]

  function pick(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - box.left - PAD.left) / plotW
    setActive(Math.min(last, Math.max(0, Math.round(ratio * last))))
  }

  function step(event: KeyboardEvent<SVGSVGElement>) {
    const moves: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      Home: -Infinity,
      End: Infinity,
    }
    const move = moves[event.key]
    if (move === undefined) return
    event.preventDefault()
    setActive((index) => Math.min(last, Math.max(0, (index ?? last) + move)))
  }

  const tooltipLeft =
    point && shown !== undefined ? Math.min(Math.max(x(shown), 70), width - 70) : 0

  return (
    <div ref={ref} className="dashboard-chart">
      <svg
        width={width}
        height={HEIGHT}
        role="img"
        tabIndex={0}
        aria-label={`Daily active users from ${dayFormat.format(days[0]!.date)} to ${dayFormat.format(days[last]!.date)}: latest ${numberFormat.format(days[last]!.users)}. Use the arrow keys to read each day, or show the table.`}
        onPointerMove={pick}
        onPointerLeave={() => setActive(undefined)}
        onKeyDown={step}
        onBlur={() => setActive(undefined)}
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line
              className="dashboard-grid-line"
              x1={PAD.left}
              x2={PAD.left + plotW}
              y1={y(tick)}
              y2={y(tick)}
            />
            <text
              className="dashboard-axis"
              x={PAD.left - 8}
              y={y(tick)}
              dy="0.32em"
              textAnchor="end"
            >
              {tick >= 10_000 ? compactFormat.format(tick) : numberFormat.format(tick)}
            </text>
          </g>
        ))}
        {xTicks.map(({ day, index }) => (
          <text
            key={index}
            className="dashboard-axis"
            x={x(index)}
            y={HEIGHT - 8}
            textAnchor="middle"
          >
            {dayFormat.format(day.date)}
          </text>
        ))}
        <path className="dashboard-area" d={area} />
        <path className="dashboard-line" d={line} />
        <circle className="dashboard-dot" cx={x(last)} cy={y(days[last]!.users)} r={4} />
        <text className="dashboard-end-label" x={x(last) + 10} y={y(days[last]!.users)} dy="0.32em">
          {compactFormat.format(days[last]!.users)}
        </text>
        {point && shown !== undefined && (
          <g aria-hidden="true">
            <line
              className="dashboard-crosshair"
              x1={x(shown)}
              x2={x(shown)}
              y1={PAD.top}
              y2={PAD.top + plotH}
            />
            <circle className="dashboard-dot" cx={x(shown)} cy={y(point.users)} r={4} />
          </g>
        )}
      </svg>
      {point && (
        <div className="dashboard-tooltip" style={{ left: tooltipLeft }} aria-hidden="true">
          <strong>{numberFormat.format(point.users)}</strong>
          <span>
            <span className="dashboard-tooltip-key" /> Active users ·{' '}
            {longDayFormat.format(point.date)}
          </span>
        </div>
      )}
      <div className="spark-visually-hidden" aria-live="polite">
        {point
          ? `${longDayFormat.format(point.date)}: ${numberFormat.format(point.users)} active users`
          : ''}
      </div>
    </div>
  )
}

/* ─── Quick actions ────────────────────────────────────────────────────────────── */

function NewProjectDialog({ onCreate }: { onCreate: (name: string, template: string) => void }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [template, setTemplate] = useState('blank')
  const [tried, setTried] = useState(false)
  const invalid = tried && !name.trim()

  function reset() {
    setName('')
    setTemplate('blank')
    setTried(false)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setTried(true)
    if (!name.trim()) {
      event.currentTarget.querySelector('input')?.focus()
      return
    }
    onCreate(name.trim(), template)
    setOpen(false)
    reset()
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(details) => {
        setOpen(details.open)
        if (!details.open) reset()
      }}
    >
      <Dialog.Trigger asChild>
        <Button.Root>
          <Button.Icon>{icons.plus}</Button.Icon>
          <Button.Label>New project</Button.Label>
        </Button.Root>
      </Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Title>New project</Dialog.Title>
          <Dialog.Description>
            Start from a template; you can change everything later.
          </Dialog.Description>
          <form className="dashboard-dialog-form" onSubmit={submit} noValidate>
            <Field
              label="Project name"
              errorText="Give the project a name."
              parts={{ root: { required: true, invalid } }}
            >
              <Input value={name} onChange={(event) => setName(event.currentTarget.value)} />
            </Field>
            <Field label="Template">
              <Select
                items={templates}
                parts={{
                  root: {
                    value: [template],
                    onValueChange: (details) => details.value[0] && setTemplate(details.value[0]),
                  },
                }}
              />
            </Field>
            <div className="dashboard-dialog-actions">
              <Dialog.CloseTrigger asChild>
                <Button.Root variant="secondary">Cancel</Button.Root>
              </Dialog.CloseTrigger>
              <Button.Root type="submit">Create project</Button.Root>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  )
}
