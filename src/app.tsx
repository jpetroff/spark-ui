import { useRef, useState } from 'react'
import { Button } from '@spark/button/react.tsx'
import { Checkbox } from '@spark/checkbox/react.tsx'
import { DatePicker } from '@spark/date-picker/react.tsx'
import { Dialog } from '@spark/dialog/react.tsx'
import { EnvironmentProvider } from '@spark/environment/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { FloatingPanel } from '@spark/floating-panel/react.tsx'
import { Format } from '@spark/format/react.tsx'
import { Highlight } from '@spark/highlight/react.tsx'
import { HoverCard } from '@spark/hover-card/react.tsx'
import { JsonTreeView } from '@spark/json-tree-view/react.tsx'
import { LocaleProvider } from '@spark/locale/react.tsx'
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
import { useStructureOutlines } from './use-structure-outlines'

/** Line Awesome icons are loaded for the playground only (see sample-styles.css). */
const icons = {
  caret: <i className="las la-angle-down" />,
  check: <i className="las la-check" />,
  minus: <i className="las la-minus" />,
  branch: <i className="las la-angle-right" />,
  plus: <i className="las la-plus" />,
  arrow: <i className="las la-arrow-right" />,
  search: <i className="las la-search" />,
  close: <i className="las la-times" />,
  mail: <i className="las la-envelope" />,
  trash: <i className="las la-trash" />,
  cog: <i className="las la-cog" />,
  user: <i className="las la-user" />,
  bell: <i className="las la-bell" />,
  more: <i className="las la-ellipsis-h" />,
  pen: <i className="las la-pen" />,
  copy: <i className="las la-copy" />,
  code: <i className="las la-code" />,
  list: <i className="las la-list" />,
  grid: <i className="las la-th-large" />,
  columns: <i className="las la-columns" />,
  bold: <i className="las la-bold" />,
  italic: <i className="las la-italic" />,
  underline: <i className="las la-underline" />,
  folder: <i className="las la-folder" />,
  folderOpen: <i className="las la-folder-open" />,
  file: <i className="las la-file" />,
}
const checkboxIcons = { indicator: icons.check, indeterminateIndicator: icons.minus }
const selectIcons = { indicator: icons.caret, itemIndicator: icons.check }

const frameworks = [
  { value: 'react', label: 'React' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'vue', label: 'Vue', disabled: true },
]
const iconFrameworks = [
  { value: 'react', label: 'React', icon: <i className="las la-atom" /> },
  { value: 'svelte', label: 'Svelte', icon: <i className="las la-fire" /> },
  { value: 'vue', label: 'Vue', icon: <i className="las la-leaf" />, disabled: true },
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
    <Field
      label="Search projects"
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
      parts={{
        input: {
          type: 'search',
          placeholder: 'Type to search',
          value: query,
          onChange: (event) => setQuery(event.currentTarget.value),
        },
      }}
    />
  )
}

/** Icon controls stacked so their icons share one column. */
function IconControls({ idPrefix }: { idPrefix: string }) {
  return (
    <>
      <ClearableSearch />
      <Select
        label="Framework"
        icon={icons.code}
        items={iconFrameworks}
        {...selectIcons}
        parts={{ root: { defaultValue: ['react'], name: `${idPrefix}-framework` } }}
      />
      <Field
        label="Email"
        endIcon={icons.mail}
        parts={{ input: { type: 'email', placeholder: 'you@example.com' } }}
      />
      <div className="canvas-row">
        <Menu triggerIcon={icons.pen} trigger="Edit" items={menuItems} />
        <Menu
          triggerIcon={icons.more}
          items={menuItems}
          parts={{ trigger: { 'aria-label': 'More actions' } }}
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

function PortalSample() {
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

export function App() {
  const [outlines, setOutlines] = useState(false)
  useStructureOutlines(outlines)

  return (
    <EnvironmentProvider>
      <LocaleProvider locale="en-GB">
        <Button
          parts={{
            button: {
              className: 'canvas-outline-toggle',
              variant: 'outline',
              size: 'sm',
              'aria-pressed': outlines,
              onClick: () => setOutlines((value) => !value),
            },
          }}
        >
          Outline structure
        </Button>
        <main className="canvas" aria-label="Component canvas">
          <div className="canvas-sample canvas-row">
            <Button>Save</Button>
            <Button parts={{ button: { variant: 'secondary' } }}>Cancel</Button>
            <Button parts={{ button: { variant: 'outline' } }}>Preview</Button>
            <Button parts={{ button: { variant: 'ghost' } }}>More</Button>
          </div>
          <div className="canvas-sample canvas-stack" aria-label="Buttons with icons" role="group">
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
          </div>
          <div className="canvas-sample canvas-stack">
            <IconControls idPrefix="md" />
          </div>
          <div className="canvas-sample canvas-sample--wide canvas-stack">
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
          </div>
          <div className="canvas-sample canvas-stack">
            <SegmentGroup
              label="View"
              items={viewItems}
              parts={{ root: { defaultValue: 'list', orientation: 'horizontal' } }}
            />
            <SegmentGroup
              label="Layout"
              items={viewItems.map((item) => ({ ...item, iconOnly: true }))}
              parts={{ root: { defaultValue: 'grid', orientation: 'horizontal' } }}
            />
            <SegmentGroup
              label="Format"
              items={formatItems}
              parts={{ root: { defaultValue: 'bold', orientation: 'horizontal' } }}
            />
          </div>
          <div className="canvas-sample canvas-stack" data-spark-density="sm">
            <IconControls idPrefix="sm" />
          </div>
          <div className="canvas-sample canvas-stack" data-spark-density="lg">
            <IconControls idPrefix="lg" />
          </div>
          <div className="canvas-sample canvas-stack">
            <Field
              label="Email"
              parts={{ input: { type: 'email', placeholder: 'you@example.com' } }}
            />
            <Checkbox label="Accept terms" {...checkboxIcons} />
            <Switch label="Email notifications" />
          </div>
          <div className="canvas-sample canvas-sample--small">
            <RadioGroup label="Plan" items={plans} parts={{ root: { defaultValue: 'free' } }} />
          </div>
          <div className="canvas-sample canvas-stack">
            <Select label="Framework" items={frameworks} {...selectIcons} />
            <NumberInput
              label="Quantity"
              parts={{ root: { defaultValue: '3', min: 0, max: 10 } }}
            />
            <DatePicker label="Appointment" />
          </div>
          <div className="canvas-sample canvas-sample--small canvas-stack">
            <SegmentGroup
              label="Billing"
              items={[
                { value: 'monthly', label: 'Monthly' },
                { value: 'yearly', label: 'Yearly' },
              ]}
              parts={{ root: { defaultValue: 'monthly' } }}
            />
            <div className="canvas-row">
              <Toggle>Bold</Toggle>
              <SwapSample />
            </div>
          </div>
          <div className="canvas-sample canvas-sample--wide">
            <Tabs
              label="Account settings"
              parts={{ root: { defaultValue: 'profile' } }}
              items={[
                {
                  value: 'profile',
                  label: 'Profile',
                  content: (
                    <form className="canvas-stack" onSubmit={(event) => event.preventDefault()}>
                      <Field
                        label="Display name"
                        parts={{ input: { defaultValue: 'Alex Morgan' } }}
                      />
                      <Select
                        label="Preferred framework"
                        items={frameworks}
                        {...selectIcons}
                        parts={{ root: { defaultValue: ['react'] } }}
                      />
                      <Checkbox
                        label="Share profile"
                        {...checkboxIcons}
                        parts={{ root: { defaultChecked: true } }}
                      />
                      <div>
                        <Button parts={{ button: { type: 'submit' } }}>Update profile</Button>
                      </div>
                    </form>
                  ),
                },
                {
                  value: 'preferences',
                  label: 'Preferences',
                  content: <Switch label="Product updates" />,
                },
              ]}
            />
          </div>
          <div className="canvas-sample canvas-row">
            <Dialog title="Edit project" trigger="Edit project">
              <form className="canvas-stack" onSubmit={(event) => event.preventDefault()}>
                <Field label="Project name" parts={{ input: { defaultValue: 'Spark UI' } }} />
                <div className="canvas-row">
                  <Button parts={{ button: { type: 'submit' } }}>Save project</Button>
                  <Button parts={{ button: { type: 'reset', variant: 'secondary' } }}>Reset</Button>
                </div>
              </form>
            </Dialog>
            <Popover title="Notifications" trigger="Notification preferences">
              <Switch label="Desktop notifications" />
            </Popover>
            <Menu
              trigger="Project actions"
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
              trigger="Open notes"
              parts={{
                root: {
                  defaultSize: { width: 280, height: 240 },
                  defaultPosition: { x: 16, y: 80 },
                },
              }}
            >
              <Field label="Note" parts={{ input: { placeholder: 'Add a note' } }} />
            </FloatingPanel>
          </div>
          <div className="canvas-sample">
            <ScrollArea parts={{ root: { style: { width: '100%', height: 280 } } }}>
              <TreeView
                label="Project files"
                nodes={files}
                branchIndicator={icons.branch}
                nodeIcon={fileIcon}
                parts={{ root: { defaultExpandedValue: ['src', 'components'] } }}
              />
            </ScrollArea>
          </div>
          <div className="canvas-sample canvas-sample--wide">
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
          </div>
          <div className="canvas-sample canvas-sample--small canvas-stack">
            <div>
              <Format value={1234.5} style="currency" currency="EUR" />
            </div>
            <div>
              <Highlight text="Components you own" query="own" />
            </div>
            <NotificationSample />
            <PortalSample />
          </div>
        </main>
      </LocaleProvider>
    </EnvironmentProvider>
  )
}
