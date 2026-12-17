import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Avatar } from '@spark/avatar/react.tsx'
import { Button } from '@spark/button/react.tsx'
import { Checkbox } from '@spark/checkbox/react.tsx'
import { Dialog } from '@spark/dialog/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Fieldset } from '@spark/fieldset/react.tsx'
import { FileUpload } from '@spark/file-upload/react.tsx'
import { Input, Textarea } from '@spark/input/react.tsx'
import { SegmentGroup } from '@spark/segment-group/react.tsx'
import { Select } from '@spark/select/react.tsx'
import { Switch } from '@spark/switch/react.tsx'
import { Tabs } from '@spark/tabs/react.tsx'
import { Toast, createToaster } from '@spark/toast/react.tsx'
import { icons } from '../icons-tabler.tsx'

type Toaster = ReturnType<typeof createToaster<ReactNode>>
type Density = 'sm' | 'default' | 'lg'

/* ─── Sample data ──────────────────────────────────────────────────────────────── */

type Profile = {
  name: string
  email: string
  role: string
  timezone: string
  bio: string
}

const savedProfile: Profile = {
  name: 'Alex Morgan',
  email: 'alex@lumen.test',
  role: 'design',
  timezone: 'Europe/London',
  bio: 'Design systems at Lumen. I care about density, contrast and keyboard paths.',
}

const roles = [
  { value: 'design', label: 'Designer' },
  { value: 'engineering', label: 'Engineer' },
  { value: 'product', label: 'Product manager' },
  { value: 'research', label: 'Researcher' },
]

const timezones = [
  { value: 'America/Los_Angeles', label: 'Los Angeles', description: 'UTC−08:00' },
  { value: 'America/New_York', label: 'New York', description: 'UTC−05:00' },
  { value: 'Europe/London', label: 'London', description: 'UTC+00:00' },
  { value: 'Europe/Berlin', label: 'Berlin', description: 'UTC+01:00' },
  { value: 'Asia/Kolkata', label: 'Kolkata', description: 'UTC+05:30' },
  { value: 'Asia/Tokyo', label: 'Tokyo', description: 'UTC+09:00' },
]

const BIO_MAX = 160
const ACCOUNT_HANDLE = 'alex-morgan'

const emailTopics = [
  { key: 'mentions', label: 'Mentions', hint: 'Someone @mentions you in a comment.' },
  { key: 'direct', label: 'Direct messages', hint: 'A teammate writes to you directly.' },
  { key: 'digest', label: 'Weekly digest', hint: 'A Monday summary of your projects.' },
  { key: 'product', label: 'Product updates', hint: 'New features, at most once a month.' },
] as const

const pushTopics = [
  { key: 'comments', label: 'Comments' },
  { key: 'assignments', label: 'Assignments' },
  { key: 'reminders', label: 'Reminders' },
] as const

type EmailKey = (typeof emailTopics)[number]['key']
type PushKey = (typeof pushTopics)[number]['key']
type Notifications = { email: Record<EmailKey, boolean>; push: Record<PushKey, boolean> }

const savedNotifications: Notifications = {
  email: { mentions: true, direct: true, digest: false, product: false },
  push: { comments: true, assignments: false, reminders: true },
}

/* ─── Page ─────────────────────────────────────────────────────────────────────── */

/** Settings demo: vertical tabs over a profile form, notifications, appearance and account. */
export function SettingsPage() {
  const [toaster] = useState(() => createToaster({ placement: 'bottom-end' }))
  const [density, setDensity] = useState<Density>('default')

  return (
    <main className="settings-page" aria-label="Settings demo">
      <div className="canvas-toolbar">
        <div>
          <h1 className="canvas-toolbar-title">Settings</h1>
          <p className="canvas-toolbar-meta">
            Account and preference forms grouped into vertical tabs.
          </p>
        </div>
      </div>

      <div className="settings-frame" data-density={density}>
        <Tabs
          label="Settings sections"
          parts={{
            root: { defaultValue: 'profile', orientation: 'vertical', className: 'settings-tabs' },
            content: { className: 'settings-panel' },
          }}
          items={[
            {
              value: 'profile',
              label: 'Profile',
              icon: icons.user,
              content: <ProfileSection toaster={toaster} />,
            },
            {
              value: 'notifications',
              label: 'Notifications',
              icon: icons.bell,
              content: <NotificationsSection toaster={toaster} />,
            },
            {
              value: 'appearance',
              label: 'Appearance',
              icon: icons.eye,
              content: <AppearanceSection density={density} onDensity={setDensity} />,
            },
            {
              value: 'account',
              label: 'Account',
              icon: icons.cog,
              content: <AccountSection toaster={toaster} />,
            },
          ]}
        />
      </div>

      <Toast toaster={toaster} parts={{ toaster: { label: 'Settings notifications' } }} />
    </main>
  )
}

function SectionHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="settings-section-header">
      <h2>{title}</h2>
      <p>{children}</p>
    </header>
  )
}

/** Save and reset, enabled once the form differs from what was saved. */
function FormActions({ dirty, saveLabel }: { dirty: boolean; saveLabel: string }) {
  return (
    <div className="settings-actions">
      <Button parts={{ button: { type: 'submit', disabled: !dirty } }}>{saveLabel}</Button>
      <Button parts={{ button: { type: 'reset', variant: 'secondary', disabled: !dirty } }}>
        Discard changes
      </Button>
      <span className="settings-actions-status" role="status">
        {dirty ? 'Unsaved changes' : ''}
      </span>
    </div>
  )
}

/* ─── Profile ──────────────────────────────────────────────────────────────────── */

function validate(profile: Profile) {
  const errors: Partial<Record<keyof Profile, string>> = {}
  if (!profile.name.trim()) errors.name = 'Enter the name people see.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim()))
    errors.email = 'Enter an email address like name@example.com.'
  if (profile.bio.length > BIO_MAX) errors.bio = `Keep it to ${BIO_MAX} characters.`
  return errors
}

function ProfileSection({ toaster }: { toaster: Toaster }) {
  const [saved, setSaved] = useState(savedProfile)
  const [draft, setDraft] = useState(savedProfile)
  const [submitted, setSubmitted] = useState(false)
  const [photo, setPhoto] = useState<string>()

  useEffect(() => () => void (photo && URL.revokeObjectURL(photo)), [photo])

  const errors = validate(draft)
  const shown = submitted ? errors : {}
  const dirty = (Object.keys(draft) as (keyof Profile)[]).some((key) => draft[key] !== saved[key])

  const set = (key: keyof Profile) => (value: string) =>
    setDraft((current) => ({ ...current, [key]: value }))

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    const firstError = (Object.keys(errors) as (keyof Profile)[])[0]
    if (firstError) {
      // Errors render on this submit, so find the field by name rather than aria-invalid.
      const field = event.currentTarget.elements.namedItem(firstError)
      if (field instanceof HTMLElement) field.focus()
      return
    }
    setSaved(draft)
    setSubmitted(false)
    toaster.create({
      title: 'Profile saved',
      description: 'Teammates see the update now.',
      type: 'success',
    })
  }

  function reset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setDraft(saved)
    setSubmitted(false)
  }

  return (
    <form className="settings-section" onSubmit={save} onReset={reset} noValidate>
      <SectionHeader title="Profile">How you appear to teammates across Lumen.</SectionHeader>

      <div className="settings-photo">
        <Avatar
          name={draft.name.trim() || 'Unnamed'}
          src={photo}
          parts={{ root: { className: 'settings-photo-avatar' } }}
        />
        <Field label="Photo" helperText="Square images work best. PNG or JPEG, up to 2 MB.">
          <FileUpload
            dropzoneText="Drop an image here or"
            trigger={<Button variant="outline">Choose image</Button>}
            deleteLabel="Remove photo"
            deleteIcon={icons.trash}
            parts={{
              root: {
                accept: 'image/png,image/jpeg',
                maxFiles: 1,
                maxFileSize: 2 * 1024 * 1024,
                onFileChange: (details) => {
                  const file = details.acceptedFiles[0]
                  setPhoto(file ? URL.createObjectURL(file) : undefined)
                },
                onFileReject: () =>
                  toaster.create({
                    title: 'That file was not added',
                    description: 'Use a PNG or JPEG image up to 2 MB.',
                    type: 'error',
                  }),
              },
            }}
          />
        </Field>
      </div>

      <div className="settings-grid">
        <Field
          label="Display name"
          errorText={shown.name}
          parts={{ root: { required: true, invalid: !!shown.name } }}
        >
          <Input
            name="name"
            autoComplete="name"
            value={draft.name}
            onChange={(event) => set('name')(event.currentTarget.value)}
          />
        </Field>
        <Field
          label="Email"
          helperText="Used for sign-in and notifications."
          errorText={shown.email}
          parts={{ root: { required: true, invalid: !!shown.email } }}
        >
          <Input
            type="email"
            name="email"
            autoComplete="email"
            startIcon={icons.mail}
            value={draft.email}
            onChange={(event) => set('email')(event.currentTarget.value)}
          />
        </Field>
        <Field label="Role">
          <Select
            items={roles}
            parts={{
              root: {
                value: [draft.role],
                onValueChange: (details) => details.value[0] && set('role')(details.value[0]),
              },
            }}
          />
        </Field>
        <Field label="Time zone">
          <Select
            items={timezones}
            icon={icons.globe}
            parts={{
              root: {
                value: [draft.timezone],
                onValueChange: (details) => details.value[0] && set('timezone')(details.value[0]),
              },
            }}
          />
        </Field>
        <Field
          label="Bio"
          labelEnd={
            <span
              className="settings-counter"
              data-over={draft.bio.length > BIO_MAX || undefined}
              aria-hidden="true"
            >
              {draft.bio.length}/{BIO_MAX}
            </span>
          }
          helperText={`A sentence or two, up to ${BIO_MAX} characters.`}
          errorText={errors.bio}
          parts={{ root: { invalid: !!errors.bio, className: 'settings-wide' } }}
        >
          <Textarea
            name="bio"
            rows={3}
            value={draft.bio}
            onChange={(event) => set('bio')(event.currentTarget.value)}
          />
        </Field>
      </div>

      <FormActions dirty={dirty} saveLabel="Save profile" />
    </form>
  )
}

/* ─── Notifications ────────────────────────────────────────────────────────────── */

function NotificationsSection({ toaster }: { toaster: Toaster }) {
  const [saved, setSaved] = useState(savedNotifications)
  const [draft, setDraft] = useState(savedNotifications)
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved)

  const pushValues = pushTopics.map((topic) => draft.push[topic.key])
  const allPush = pushValues.every(Boolean)
  const somePush = pushValues.some(Boolean)

  function setPushAll(on: boolean) {
    setDraft((current) => ({
      ...current,
      push: Object.fromEntries(pushTopics.map((topic) => [topic.key, on])) as Notifications['push'],
    }))
  }

  return (
    <form
      className="settings-section"
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        setSaved(draft)
        toaster.create({ title: 'Notification preferences saved', type: 'success' })
      }}
      onReset={(event) => {
        event.preventDefault()
        setDraft(saved)
      }}
    >
      <SectionHeader title="Notifications">Choose what reaches you, and where.</SectionHeader>

      <Fieldset legend="Email" helperText={`Sent to ${savedProfile.email}.`}>
        <div className="settings-switches">
          {emailTopics.map((topic) => (
            <div key={topic.key} className="settings-switch-row">
              <div>
                <span className="settings-switch-label" id={`email-${topic.key}`}>
                  {topic.label}
                </span>
                <span className="settings-switch-hint" id={`email-${topic.key}-hint`}>
                  {topic.hint}
                </span>
              </div>
              <Switch
                parts={{
                  root: {
                    checked: draft.email[topic.key],
                    onCheckedChange: (details) =>
                      setDraft((current) => ({
                        ...current,
                        email: { ...current.email, [topic.key]: details.checked },
                      })),
                  },
                  hiddenInput: {
                    'aria-labelledby': `email-${topic.key}`,
                    'aria-describedby': `email-${topic.key}-hint`,
                  },
                }}
              />
            </div>
          ))}
        </div>
      </Fieldset>

      <Fieldset legend="Push" helperText="On your phone and in the desktop app.">
        <div className="settings-checks">
          <Checkbox
            parts={{
              root: {
                checked: allPush ? true : somePush ? 'indeterminate' : false,
                onCheckedChange: () => setPushAll(!allPush),
              },
            }}
          >
            All push notifications
          </Checkbox>
          <div className="settings-checks-nested">
            {pushTopics.map((topic) => (
              <Checkbox
                key={topic.key}
                parts={{
                  root: {
                    checked: draft.push[topic.key],
                    onCheckedChange: (details) =>
                      setDraft((current) => ({
                        ...current,
                        push: { ...current.push, [topic.key]: details.checked === true },
                      })),
                  },
                }}
              >
                {topic.label}
              </Checkbox>
            ))}
          </div>
        </div>
      </Fieldset>

      <FormActions dirty={dirty} saveLabel="Save preferences" />
    </form>
  )
}

/* ─── Appearance ───────────────────────────────────────────────────────────────── */

function AppearanceSection({
  density,
  onDensity,
}: {
  density: Density
  onDensity: (density: Density) => void
}) {
  const [theme, setTheme] = useState('system')
  const [reduceMotion, setReduceMotion] = useState(false)

  return (
    <div className="settings-section">
      <SectionHeader title="Appearance">
        Density applies to this settings frame right away, so you can try each one.
      </SectionHeader>

      <Fieldset legend="Density" helperText="Row heights, padding and type size scale together.">
        <SegmentGroup
          items={[
            { value: 'sm', label: 'Compact' },
            { value: 'default', label: 'Default' },
            { value: 'lg', label: 'Comfortable' },
          ]}
          parts={{
            root: {
              value: density,
              // Explicit: inside the vertical Tabs it would otherwise come out vertical too.
              orientation: 'horizontal',
              onValueChange: (details) => details.value && onDensity(details.value as Density),
            },
          }}
        />
      </Fieldset>

      <Fieldset legend="Theme" helperText="Demo only: the playground keeps its own theme.">
        <SegmentGroup
          items={[
            { value: 'system', label: 'System', icon: icons.cog },
            { value: 'light', label: 'Light', icon: icons.eye },
            { value: 'dark', label: 'Dark', icon: icons.eyeOff },
          ]}
          parts={{
            root: {
              value: theme,
              orientation: 'horizontal',
              onValueChange: (details) => details.value && setTheme(details.value),
            },
          }}
        />
      </Fieldset>

      <Switch
        parts={{
          root: {
            checked: reduceMotion,
            onCheckedChange: (details) => setReduceMotion(details.checked),
          },
        }}
      >
        Reduce motion
      </Switch>
    </div>
  )
}

/* ─── Account ──────────────────────────────────────────────────────────────────── */

function AccountSection({ toaster }: { toaster: Toaster }) {
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [confirmText, setConfirmText] = useState('')
  const [signOutOpen, setSignOutOpen] = useState(false)
  const confirmed = confirmText.trim() === ACCOUNT_HANDLE

  return (
    <div className="settings-section">
      <SectionHeader title="Account">Your data, your sessions, and leaving Lumen.</SectionHeader>

      <section className="settings-card" aria-labelledby="settings-export">
        <div>
          <h3 id="settings-export">Export your data</h3>
          <p>A ZIP of your profile, projects and comments, emailed within an hour.</p>
        </div>
        <Button
          icon={icons.file}
          parts={{
            button: {
              variant: 'outline',
              onClick: () =>
                toaster.create({
                  title: 'Export started',
                  description: `We will email ${savedProfile.email} when it is ready.`,
                  type: 'info',
                }),
            },
          }}
        >
          Request export
        </Button>
      </section>

      <section className="settings-card" aria-labelledby="settings-sessions">
        <div>
          <h3 id="settings-sessions">Sessions</h3>
          <p>Signed in on 3 devices. Signing out everywhere keeps this one.</p>
        </div>
        <Dialog.Root
          open={signOutOpen}
          onOpenChange={(details) => setSignOutOpen(details.open)}
          role="alertdialog"
        >
          <Dialog.Trigger asChild>
            <Button.Root variant="outline">Sign out other devices</Button.Root>
          </Dialog.Trigger>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Title>Sign out of 2 other devices?</Dialog.Title>
              <Dialog.Description>
                They will need your password to sign in again. This device stays signed in.
              </Dialog.Description>
              <div className="settings-dialog-actions">
                <Dialog.CloseTrigger asChild>
                  <Button.Root variant="secondary">Cancel</Button.Root>
                </Dialog.CloseTrigger>
                <Button
                  parts={{
                    button: {
                      onClick: () => {
                        setSignOutOpen(false)
                        toaster.create({ title: 'Signed out of 2 devices', type: 'success' })
                      },
                    },
                  }}
                >
                  Sign out
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Positioner>
        </Dialog.Root>
      </section>

      <section className="settings-card settings-danger" aria-labelledby="settings-delete">
        <div>
          <h3 id="settings-delete">Delete account</h3>
          <p>
            Removes your profile and everything you own. Shared projects move to their other
            members. This cannot be undone.
          </p>
        </div>
        <Dialog.Root
          open={deleteOpen}
          onOpenChange={(details) => {
            setDeleteOpen(details.open)
            if (!details.open) setConfirmText('')
          }}
          role="alertdialog"
        >
          <Dialog.Trigger asChild>
            <Button.Root variant="outline" className="settings-danger-outline">
              Delete account…
            </Button.Root>
          </Dialog.Trigger>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Title>Delete your account?</Dialog.Title>
              <Dialog.Description>
                Your profile, projects and comments are removed after 14 days. To confirm, type{' '}
                <strong>{ACCOUNT_HANDLE}</strong> below.
              </Dialog.Description>
              <form
                className="settings-dialog-form"
                onSubmit={(event) => {
                  event.preventDefault()
                  if (!confirmed) return
                  setDeleteOpen(false)
                  setConfirmText('')
                  toaster.create({
                    title: 'Account scheduled for deletion',
                    description: 'Sign in within 14 days to cancel. (Demo: nothing was deleted.)',
                    type: 'warning',
                  })
                }}
              >
                <Field label="Account name">
                  <Input
                    autoComplete="off"
                    spellCheck={false}
                    value={confirmText}
                    onChange={(event) => setConfirmText(event.currentTarget.value)}
                  />
                </Field>
                <div className="settings-dialog-actions">
                  <Dialog.CloseTrigger asChild>
                    <Button.Root variant="secondary">Cancel</Button.Root>
                  </Dialog.CloseTrigger>
                  <Button.Root
                    type="submit"
                    disabled={!confirmed}
                    className="settings-danger-solid"
                  >
                    Delete account
                  </Button.Root>
                </div>
              </form>
            </Dialog.Content>
          </Dialog.Positioner>
        </Dialog.Root>
      </section>
    </div>
  )
}
