import './layouts.stories.css'

import type { ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Skeleton } from './react.tsx'
import { Button } from '@spark/button/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Input } from '@spark/input/react.tsx'
import { ListItem } from '@spark/list-item/react.tsx'
import { icons } from '@/icons-tabler.tsx'

/**
 * Loading layouts: a section keeps its real containers while it loads and swaps only the leaves
 * for Skeleton parts at the size of the content they stand for. Toggle `loaded` to swap them
 * back: nothing around them moves. The containers here are ordinary CSS
 * (layouts.stories.css), as an app's own would be.
 */
interface LayoutArgs {
  /** Show the loaded content in the same containers instead of placeholders. */
  loaded: boolean
}

const meta = {
  title: 'Patterns/Loading layouts',
  args: { loaded: false },
  parameters: { layout: 'padded' },
} satisfies Meta<LayoutArgs>

export default meta
type Story = StoryObj<LayoutArgs>

/** Wraps a loading section in one status region; loaded content needs none. */
function Section({
  loaded,
  label,
  children,
}: {
  loaded: boolean
  label: string
  children: ReactNode
}) {
  return loaded ? <>{children}</> : <Skeleton.Root label={label}>{children}</Skeleton.Root>
}

/* ─── List / inbox ─────────────────────────────────────────────────────────── */

const messages = [
  { from: 'Mara Lindqvist', subject: 'Quarterly numbers are in', time: '09:12' },
  { from: 'Build bot', subject: 'main: 2 checks failed on deploy preview', time: '08:47' },
  { from: 'Ishaan Rao', subject: 'Re: Design review notes', time: 'Yesterday' },
  { from: 'Support', subject: 'Your ticket #4821 was updated', time: 'Yesterday' },
  { from: 'Theo Marchetti', subject: 'Lunch on Friday?', time: 'Mon' },
]

/**
 * A list of two-line rows with an avatar: the toolbar keeps its real controls, and each row keeps
 * the same `data-combo` row markup as the loaded one, with an avatar circle of the avatar's size,
 * a name bar, a description bar in the description type, and a short bar for the time. Show as many rows as fit the first screen, not the whole page.
 */
export const List: Story = {
  render: ({ loaded }) => (
    <div className="sample-frame">
      <div className="sample-list-toolbar">
        <span className="sample-list-search">
          <Input aria-label="Search mail" type="search" startIcon={icons.search} />
        </span>
        <Button
          variant="ghost"
          icon={icons.archive}
          parts={{ button: { 'aria-label': 'Archive' } }}
        />
        <Button variant="ghost" icon={icons.trash} parts={{ button: { 'aria-label': 'Delete' } }} />
      </div>
      <Section loaded={loaded} label="Loading messages">
        <div className="sample-list-rows">
          {messages.map((message, index) =>
            loaded ? (
              <span key={message.subject} data-combo="block" className="sample-list-row">
                <span data-combo="leading">
                  <span className="sample-avatar" aria-hidden="true">
                    {message.from[0]}
                  </span>
                </span>
                <span data-combo="mid multiline">
                  <span>{message.from}</span>
                  <span>{message.subject}</span>
                </span>
                <span data-combo="trailing">
                  <span>{message.time}</span>
                </span>
              </span>
            ) : (
              <span key={index} data-combo="block" className="sample-list-row">
                <span data-combo="leading">
                  <Skeleton.Icon round size="2rem" />
                </span>
                <span data-combo="mid multiline">
                  <Skeleton.Bar width={[32, 44, 28, 36, 40][index]} />
                  <Skeleton.Bar width={[64, 78, 52, 70, 46][index]} />
                </span>
                <span data-combo="trailing">
                  <Skeleton.Bar width="3em" />
                </span>
              </span>
            ),
          )}
        </div>
      </Section>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Loading messages')
    // The real toolbar stays usable while the rows load.
    await expect(canvas.getByRole('searchbox', { name: 'Search mail' })).toBeEnabled()
  },
}

/* ─── Dashboard ────────────────────────────────────────────────────────────── */

const stats = [
  { label: 'Revenue', value: '€48.2K' },
  { label: 'Daily active users', value: '3,904' },
  { label: 'Conversion rate', value: '4.7%' },
  { label: 'Storage', value: '61 GB' },
]

const activity = [
  { icon: icons.user, label: 'Mara joined Design' },
  { icon: icons.file, label: 'Q3 report exported' },
  { icon: icons.cog, label: 'Billing plan changed' },
  { icon: icons.mail, label: '12 invites sent' },
]

/**
 * Tiles and cards: headings, numbers and captions become bars set in their own type, so each
 * bar is as tall as the line it replaces; a chart becomes one Block; a feed reuses Skeleton
 * list rows. Card frames and titles that never change can stay real.
 */
export const Dashboard: Story = {
  render: ({ loaded }) => (
    <Section loaded={loaded} label="Loading dashboard">
      <div className="sample-frame sample-dashboard">
        <section className="sample-stats" aria-label="Key metrics">
          {stats.map((stat, index) => (
            <div key={stat.label} className="sample-tile">
              <span className="sample-tile-label">
                {loaded ? stat.label : <Skeleton.Bar width={[50, 70, 60, 40][index]} />}
              </span>
              <span className="sample-tile-value">
                {loaded ? stat.value : <Skeleton.Bar width={55} />}
              </span>
            </div>
          ))}
        </section>
        <div className="sample-cards">
          <section className="sample-card">
            <h2 className="sample-card-title">Revenue trend</h2>
            {loaded ? (
              <svg
                className="sample-chart"
                viewBox="0 0 300 100"
                preserveAspectRatio="none"
                role="img"
                aria-label="Revenue rising over 30 days"
              >
                <polyline
                  points="0,80 40,72 80,76 120,58 160,62 200,40 240,44 300,22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            ) : (
              <Skeleton.Block className="sample-chart" />
            )}
          </section>
          <section className="sample-card">
            <h2 className="sample-card-title">Recent activity</h2>
            <div>
              {activity.map((item, index) =>
                loaded ? (
                  <ListItem key={item.label} icon={item.icon} label={item.label} />
                ) : (
                  <Skeleton.Item key={index} index={index} icon />
                ),
              )}
            </div>
          </section>
        </div>
      </div>
    </Section>
  ),
}

/* ─── Detail / form ────────────────────────────────────────────────────────── */

const fields = [
  { label: 'Display name', value: 'Mara Lindqvist' },
  { label: 'Email', value: 'mara@example.com' },
  { label: 'Team', value: 'Design' },
  { label: 'Time zone', value: 'Europe/Stockholm' },
]

/**
 * A form whose values are loading: the title and intro become bars in heading and body type,
 * each field keeps its label width and a Block exactly one control tall (--size-row-min), and
 * the actions stay real but unavailable until there is something to save. Fields stay in their
 * grid, so the form never reflows.
 */
export const DetailForm: Story = {
  render: ({ loaded }) => (
    <div className="sample-frame sample-form">
      <Section loaded={loaded} label="Loading profile">
        <header className="sample-form-header">
          {/* A heading or paragraph with only a placeholder in it would be announced empty:
              keep the class (and so the type size) on a plain element instead. */}
          {loaded ? (
            <h2 className="sample-form-title">Mara Lindqvist</h2>
          ) : (
            <div className="sample-form-title">
              <Skeleton.Bar width={38} />
            </div>
          )}
          {loaded ? (
            <p className="sample-form-intro">Member since March 2021 · Design team</p>
          ) : (
            <div className="sample-form-intro">
              <Skeleton.Bar width={52} />
            </div>
          )}
        </header>
      </Section>
      <div className="sample-form-fields">
        {fields.map((field, index) =>
          loaded ? (
            <Field key={field.label} label={field.label}>
              <Input defaultValue={field.value} />
            </Field>
          ) : (
            <div key={field.label} className="sample-field" aria-hidden="true">
              <span className="sample-field-label">
                <Skeleton.Bar width={[30, 18, 16, 26][index]} />
              </span>
              <Skeleton.Block className="sample-control" />
            </div>
          ),
        )}
      </div>
      <div className="sample-form-actions">
        <Button variant="outline">Cancel</Button>
        <Button disabled={!loaded}>Save changes</Button>
      </div>
    </div>
  ),
}
