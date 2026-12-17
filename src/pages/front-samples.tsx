import { useRef, useState, type HTMLAttributes, type ReactNode } from 'react'
import { Button } from '@spark/button/react.tsx'
import { Checkbox } from '@spark/checkbox/react.tsx'
import { DatePicker } from '@spark/date-picker/react.tsx'
import { Dialog } from '@spark/dialog/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { FloatingPanel } from '@spark/floating-panel/react.tsx'
import { Format } from '@spark/format/react.tsx'
import { Highlight } from '@spark/highlight/react.tsx'
import { HoverCard } from '@spark/hover-card/react.tsx'
import { JsonTreeView } from '@spark/json-tree-view/react.tsx'
import { Menu } from '@spark/menu/react.tsx'
import { NumberInput } from '@spark/number-input/react.tsx'
import { Popover } from '@spark/popover/react.tsx'
import { Portal } from '@spark/portal/react.tsx'
import { RadioGroup } from '@spark/radio-group/react.tsx'
import { ScrollArea } from '@spark/scroll-area/react.tsx'
import { SegmentGroup } from '@spark/segment-group/react.tsx'
import { Select } from '@spark/select/react.tsx'
import { Swap } from '@spark/swap/react.tsx'
import { Switch } from '@spark/switch/react.tsx'
import { Tabs } from '@spark/tabs/react.tsx'
import { Toast, createToaster } from '@spark/toast/react.tsx'
import { Toggle } from '@spark/toggle/react.tsx'
import { TreeView } from '@spark/tree-view/react.tsx'
import { icons } from '../icons-tabler.tsx'
import { Fieldset } from '@spark/fieldset/react.tsx'
import { Input } from '@spark/input/react.tsx'

const checkboxIcons = { indicator: icons.check, indeterminateIndicator: icons.minus }
const selectIcons = { indicator: icons.caret, itemIndicator: icons.check }

const frameworks = [
  { value: 'react', label: 'React' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'vue', label: 'Vue', disabled: true },
]
const iconFrameworks = [
  { value: 'react', label: 'React', icon: icons.atom },
  { value: 'svelte', label: 'Svelte', icon: icons.fire },
  { value: 'vue', label: 'Vue', icon: icons.leaf, disabled: true },
]
const menuItems = [
  { value: 'edit', label: 'Edit', icon: icons.pen },
  { value: 'duplicate', label: 'Duplicate', icon: icons.copy },
  { value: 'archive', label: 'Archive', icon: icons.trash, disabled: true },
]
const viewItems = [
  { value: 'list', label: 'List', icon: icons.list },
  { value: 'grid', label: 'Grid', icon: icons.grid },
  { value: 'board', label: 'Board', icon: icons.columns },
]
const formatItems = [
  { value: 'bold', label: 'Bold', icon: icons.bold, iconOnly: true },
  { value: 'italic', label: 'Italic', icon: icons.italic, iconOnly: true },
  { value: 'underline', label: 'Underline', icon: icons.underline, iconOnly: true },
]
const settingsTabs = [
  { value: 'profile', label: 'Profile', icon: icons.user, content: 'Profile details.' },
  { value: 'alerts', label: 'Alerts', icon: icons.bell, content: 'Alert preferences.' },
  { value: 'advanced', label: 'Advanced', icon: icons.cog, content: 'Advanced options.' },
]
const fileIcon = (_node: unknown, state: { branch: boolean; expanded: boolean }) =>
  state.branch ? (state.expanded ? icons.folderOpen : icons.folder) : icons.file
const plans = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { value: 'team', label: 'Team' },
]
const files = [
  {
    id: 'src',
    name: 'src',
    children: [
      { id: 'app', name: 'app.tsx' },
      { id: 'styles', name: 'styles.css' },
      {
        id: 'components',
        name: 'components',
        children: frameworks.map(({ value }) => ({ id: value, name: `${value}.tsx` })),
      },
    ],
  },
  ...Array.from({ length: 12 }, (_, index) => ({
    id: `sample-${index}`,
    name: `sample-${index + 1}.tsx`,
  })),
]

function NotificationSample() {
  const [toaster] = useState(() => createToaster({ placement: 'bottom-end' }))
  return (
    <>
      <Button
        parts={{
          button: {
            onClick: () =>
              toaster.create({
                title: 'Changes saved',
                description: 'Your project is up to date.',
                type: 'success',
              }),
          },
        }}
      >
        Show notification
      </Button>
      <Toast toaster={toaster} parts={{ toaster: { label: 'Canvas notifications' } }} />
    </>
  )
}

function ClearableSearch() {
  const [query, setQuery] = useState('')
  return (
    <Field label="Search projects">
      <Input
        type="search"
        placeholder="Type to search"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
        startIcon={icons.search}
        endSlot={
          query ? (
            <Button
              icon={icons.close}
              parts={{
                button: {
                  variant: 'ghost',
                  size: 'sm',
                  'aria-label': 'Clear search',
                  onClick: () => setQuery(''),
                },
              }}
            />
          ) : null
        }
      />
    </Field>
  )
}

/** Icon controls stacked so their icons share one column. */
function IconControls({ idPrefix }: { idPrefix: string }) {
  return (
    <>
      <ClearableSearch />
      <Field label="Framework">
        <Select
          icon={icons.code}
          items={iconFrameworks}
          {...selectIcons}
          parts={{ root: { defaultValue: ['react'], name: `${idPrefix}-framework` } }}
        />
      </Field>
      <Field label="Email">
        <Input type="email" placeholder="you@example.com" endIcon={icons.mail} />
      </Field>
      <div className="canvas-row">
        <Menu
          trigger={
            <Button variant="outline" icon={icons.pen}>
              Edit
            </Button>
          }
          items={menuItems}
        />
        <Menu
          trigger={<Button variant="outline" icon={icons.more} aria-label="More actions" />}
          items={menuItems}
        />
        <Button icon={icons.plus}>Add</Button>
        <Button
          icon={icons.trash}
          parts={{ button: { variant: 'outline', 'aria-label': 'Delete' } }}
        />
      </div>
    </>
  )
}

function SwapSample() {
  const [saved, setSaved] = useState(false)
  return (
    <Button
      parts={{
        button: {
          variant: 'outline',
          onClick: () => setSaved((value) => !value),
          'aria-pressed': saved,
        },
      }}
    >
      <Swap on="Saved" off="Save changes" parts={{ root: { swap: saved } }} />
    </Button>
  )
}

export function PortalSample() {
  const container = useRef<HTMLDivElement>(null)
  return (
    <>
      <div ref={container} />
      <Portal container={container}>
        <Button parts={{ button: { variant: 'secondary' } }}>Portaled button</Button>
      </Portal>
    </>
  )
}

export type FrontSample = {
  id: string
  label: string
  /** Layout classes added to `canvas-sample`, e.g. `canvas-stack canvas-sample--wide`. */
  className: string
  /** Extra attributes for the sample wrapper. */
  attributes?: HTMLAttributes<HTMLDivElement>
  /** Set on the front-page entries that only repeat another sample at a fixed density. */
  density?: 'sm' | 'lg'
  /** `idPrefix` keeps form `name`s unique when a sample renders more than once. */
  render: (idPrefix: string) => ReactNode
}

/** The front-page mix, in canvas order. The densities page reuses it. */
export const frontSamples: FrontSample[] = [
  {
    id: 'buttons',
    label: 'Buttons',
    className: 'canvas-row',
    render: () => (
      <>
        <Button>Save</Button>
        <Button parts={{ button: { variant: 'secondary' } }}>Cancel</Button>
        <Button parts={{ button: { variant: 'outline' } }}>Preview</Button>
        <Button parts={{ button: { variant: 'ghost' } }}>More</Button>
      </>
    ),
  },
  {
    id: 'icon-buttons',
    label: 'Buttons with icons',
    className: 'canvas-stack',
    attributes: { 'aria-label': 'Buttons with icons', role: 'group' },
    render: () => (
      <>
        <div className="canvas-row">
          <Button icon={icons.plus}>New project</Button>
          <Button icon={icons.cog} parts={{ button: { variant: 'secondary' } }}>
            Settings
          </Button>
          <Button endIcon={icons.arrow} parts={{ button: { variant: 'outline' } }}>
            Continue
          </Button>
        </div>
        {(['default', 'secondary', 'outline', 'ghost'] as const).map((variant) => (
          <div className="canvas-row" key={variant}>
            {(['sm', 'default', 'lg'] as const).map((size) => (
              <Button
                key={size}
                icon={icons.trash}
                parts={{
                  button: { variant, size, 'aria-label': `Delete (${variant} ${size})` },
                }}
              />
            ))}
            <Button
              icon={icons.cog}
              parts={{
                button: { variant, disabled: true, 'aria-label': 'Settings (disabled)' },
              }}
            />
          </div>
        ))}
      </>
    ),
  },
  {
    id: 'icon-controls',
    label: 'Icon controls',
    className: 'canvas-stack',
    render: (idPrefix) => <IconControls idPrefix={idPrefix} />,
  },
  {
    id: 'tabs-icons',
    label: 'Tabs with icons',
    className: 'canvas-sample--wide canvas-stack',
    render: () => (
      <>
        <Tabs
          label="Settings with icons"
          items={settingsTabs}
          parts={{ root: { defaultValue: 'profile' } }}
        />
        <Tabs
          label="Settings, icon only"
          items={settingsTabs.map((item) => ({ ...item, iconOnly: true }))}
          parts={{ root: { defaultValue: 'alerts' } }}
        />
        <Tabs
          label="Vertical settings"
          items={settingsTabs}
          parts={{ root: { defaultValue: 'profile', orientation: 'vertical' } }}
        />
      </>
    ),
  },
  {
    id: 'segment-groups',
    label: 'Segment groups',
    className: 'canvas-stack',
    render: () => (
      <>
        <Fieldset legend="View">
          <SegmentGroup
            items={viewItems}
            parts={{ root: { defaultValue: 'list', orientation: 'horizontal' } }}
          />
        </Fieldset>
        <Fieldset legend="Layout">
          <SegmentGroup
            items={viewItems.map((item) => ({ ...item, iconOnly: true }))}
            parts={{ root: { defaultValue: 'grid', orientation: 'horizontal' } }}
          />
        </Fieldset>
        <Fieldset legend="Format">
          <SegmentGroup
            items={formatItems}
            parts={{ root: { defaultValue: 'bold', orientation: 'horizontal' } }}
          />
        </Fieldset>
      </>
    ),
  },
  {
    id: 'icon-controls-sm',
    label: 'Icon controls (sm)',
    className: 'canvas-stack',
    density: 'sm',
    render: () => <IconControls idPrefix="sm" />,
  },
  {
    id: 'icon-controls-lg',
    label: 'Icon controls (lg)',
    className: 'canvas-stack',
    density: 'lg',
    render: () => <IconControls idPrefix="lg" />,
  },
  {
    id: 'form-basics',
    label: 'Field, checkbox, switch',
    className: 'canvas-stack',
    render: () => (
      <>
        <Field label="Email">
          <Input type="email" placeholder="you@example.com" />
        </Field>
        <Checkbox {...checkboxIcons}>Accept terms</Checkbox>
        <Switch>Email notifications</Switch>
      </>
    ),
  },
  {
    id: 'radio-group',
    label: 'Radio group',
    className: 'canvas-sample--small',
    render: () => (
      <Fieldset legend="Plan">
        <RadioGroup items={plans} parts={{ root: { defaultValue: 'free' } }} />
      </Fieldset>
    ),
  },
  {
    id: 'pickers',
    label: 'Select, number input, date picker',
    className: 'canvas-stack',
    render: () => (
      <>
        <Field label="Framework">
          <Select items={frameworks} {...selectIcons} />
        </Field>
        <Field label="Quantity">
          <NumberInput parts={{ root: { defaultValue: '3', min: 0, max: 10 } }} />
        </Field>
        <Field label="Appointment">
          <DatePicker />
        </Field>
      </>
    ),
  },
  {
    id: 'toggles',
    label: 'Billing, toggle, swap',
    className: 'canvas-sample--small canvas-stack',
    render: () => (
      <>
        <Fieldset legend="Billing">
          <SegmentGroup
            items={[
              { value: 'monthly', label: 'Monthly' },
              { value: 'yearly', label: 'Yearly' },
            ]}
            parts={{ root: { defaultValue: 'monthly' } }}
          />
        </Fieldset>
        <div className="canvas-row">
          <Toggle>Bold</Toggle>
          <SwapSample />
        </div>
      </>
    ),
  },
  {
    id: 'account-tabs',
    label: 'Account settings form',
    className: 'canvas-sample--wide',
    render: () => (
      <Tabs
        label="Account settings"
        parts={{ root: { defaultValue: 'profile' } }}
        items={[
          {
            value: 'profile',
            label: 'Profile',
            content: (
              <form className="canvas-stack" onSubmit={(event) => event.preventDefault()}>
                <Field label="Display name">
                  <Input defaultValue="Alex Morgan" />
                </Field>
                <Field label="Preferred framework">
                  <Select
                    items={frameworks}
                    {...selectIcons}
                    parts={{ root: { defaultValue: ['react'] } }}
                  />
                </Field>
                <Checkbox {...checkboxIcons} parts={{ root: { defaultChecked: true } }}>
                  Share profile
                </Checkbox>
                <div>
                  <Button parts={{ button: { type: 'submit' } }}>Update profile</Button>
                </div>
              </form>
            ),
          },
          {
            value: 'preferences',
            label: 'Preferences',
            content: <Switch>Product updates</Switch>,
          },
        ]}
      />
    ),
  },
  {
    id: 'overlays',
    label: 'Overlays',
    className: 'canvas-row',
    render: () => (
      <>
        <Dialog title="Edit project" trigger={<Button variant="outline">Edit project</Button>}>
          <form className="canvas-stack" onSubmit={(event) => event.preventDefault()}>
            <Field label="Project name">
              <Input defaultValue="Spark UI" />
            </Field>
            <div className="canvas-row">
              <Button parts={{ button: { type: 'submit' } }}>Save project</Button>
              <Button parts={{ button: { type: 'reset', variant: 'secondary' } }}>Reset</Button>
            </div>
          </form>
        </Dialog>
        <Popover title="Notifications" trigger="Notification preferences">
          <Switch>Desktop notifications</Switch>
        </Popover>
        <Menu
          trigger={<Button variant="outline">Project actions</Button>}
          items={[
            { value: 'edit', label: 'Edit' },
            { value: 'duplicate', label: 'Duplicate' },
            { value: 'archive', label: 'Archive', disabled: true },
          ]}
        />
        <HoverCard trigger="About Spark UI">
          <Highlight text="Components you own" query="own" />
        </HoverCard>
        <FloatingPanel
          title="Notes"
          trigger={<Button variant="outline">Open notes</Button>}
          parts={{
            root: {
              defaultSize: { width: 280, height: 240 },
              defaultPosition: { x: 16, y: 80 },
            },
          }}
        >
          <Field label="Note">
            <Input placeholder="Add a note" />
          </Field>
        </FloatingPanel>
      </>
    ),
  },
  {
    id: 'tree-view',
    label: 'Tree view in scroll area',
    className: '',
    render: () => (
      <ScrollArea parts={{ root: { style: { width: '100%', height: 280 } } }}>
        <TreeView
          label="Project files"
          nodes={files}
          branchIndicator={icons.branch}
          nodeIcon={fileIcon}
          parts={{ root: { defaultExpandedValue: ['src', 'components'] } }}
        />
      </ScrollArea>
    ),
  },
  {
    id: 'json-tree-view',
    label: 'JSON tree view',
    className: 'canvas-sample--wide',
    render: () => (
      <JsonTreeView
        label="Project configuration"
        data={{
          name: 'Spark UI',
          private: true,
          frameworks: ['React', 'Svelte'],
          settings: { notifications: true, theme: 'dark' },
        }}
        parts={{ root: { defaultExpandedDepth: 2 }, tree: { arrow: icons.branch } }}
      />
    ),
  },
  {
    id: 'utilities',
    label: 'Format, highlight, toast, portal',
    className: 'canvas-sample--small canvas-stack',
    render: () => (
      <>
        <div>
          <Format value={1234.5} style="currency" currency="EUR" />
        </div>
        <div>
          <Highlight text="Components you own" query="own" />
        </div>
        <NotificationSample />
        <PortalSample />
      </>
    ),
  },
]

/** The wrapper class of a front sample, as the front page renders it. */
export function sampleClassName(sample: FrontSample) {
  return ['canvas-sample', sample.className].filter(Boolean).join(' ')
}
