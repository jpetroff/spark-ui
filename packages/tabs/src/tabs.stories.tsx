import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs } from './react.tsx'
import { Button } from '@spark/button/react.tsx'
import { useState, type CSSProperties } from 'react'
import { expect, waitFor } from 'storybook/test'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'
const items = [
  { value: 'overview', label: 'Overview', content: 'Your project at a glance.' },
  { value: 'settings', label: 'Settings', content: 'Manage your project settings.' },
  { value: 'billing', label: 'Billing', content: 'Billing is unavailable.', disabled: true },
]
const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: { label: 'Project settings', items, parts: { root: { defaultValue: 'overview' } } },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

/** Box of a tab's underline (its ::after) and of the list line (the list's ::before). */
const underline = (tab: HTMLElement) => {
  const box = tab.getBoundingClientRect()
  const after = getComputedStyle(tab, '::after')
  return { box, color: after.backgroundColor, width: after.width, height: after.height }
}
const resolve = (el: Element, token: string) => {
  const probe = document.createElement('span')
  probe.style.color = `var(${token})`
  el.append(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  return color
}

/** Borderless tabs; the selected one is underlined in the primary action color, over the list line. */
export const Default: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const list = canvas.getByRole('tablist')
    const settings = canvas.getByRole('tab', { name: 'Settings' })
    await userEvent.click(settings)
    await expect(settings).toHaveAttribute('aria-selected', 'true')
    const line = underline(settings)
    // The underline color fades in over --duration-interaction. Resolve the token outside waitFor:
    // it reruns on every DOM change, so adding the probe there would loop and freeze the page.
    const action = resolve(canvasElement, '--color-background-action')
    await waitFor(() => expect(underline(settings).color).toBe(action))
    await expect(line.height).toBe(getComputedStyle(list).getPropertyValue('--size-tab-indicator'))
    // The underline ends on the list's bottom edge, so it lies over the list line.
    await expect(line.box.bottom).toBeCloseTo(list.getBoundingClientRect().bottom, 0)
    const overview = canvas.getByRole('tab', { name: 'Overview' })
    await waitFor(() => expect(underline(overview).color).toBe('rgba(0, 0, 0, 0)'))
  },
}

/** Vertical tabs put the list line and the selected underline on the side facing the panels. */
export const Vertical: Story = {
  args: { parts: { root: { defaultValue: 'overview', orientation: 'vertical' } } },
  play: async ({ canvas }) => {
    const list = canvas.getByRole('tablist')
    const tab = canvas.getByRole('tab', { name: 'Overview' })
    const line = underline(tab)
    await expect(line.width).toBe(getComputedStyle(list).getPropertyValue('--size-tab-indicator'))
    await expect(line.box.right).toBeCloseTo(list.getBoundingClientRect().right, 0)
  },
}

export const Controlled: Story = {
  render: function Controlled(args) {
    const [value, setValue] = useState<string | null>('overview')
    return (
      <Tabs
        {...args}
        parts={{ root: { value, onValueChange: (details) => setValue(details.value) } }}
      />
    )
  },
}

const iconItems = [
  { ...items[0], icon: icons.home },
  { ...items[1], icon: icons.cog },
  { ...items[2], icon: icons.creditCard },
]

export const WithIcons: Story = { args: { items: iconItems } }

export const VerticalWithIcons: Story = {
  args: {
    items: iconItems,
    parts: { root: { defaultValue: 'overview', orientation: 'vertical' } },
  },
}

/**
 * The tab list look is its own pattern (patterns.css, tab list) with its own tokens
 * (tokens.css 6c). Retheme every Tabs through the --color-*-tab* and --size-tab-indicator
 * tokens, or tune one list with the --s-tabs--* variables, as here.
 */
export const CustomLook: Story = {
  args: {
    items: iconItems,
    parts: {
      root: { defaultValue: 'overview' },
      list: {
        style: {
          '--s-tabs--gap': 'var(--space-list-inset)',
          '--s-tabs--indicator-size': '3px',
          '--s-tabs--line-color': 'transparent',
          '--color-background-tab-hover': 'var(--color-background-neutral-hover)',
          '--color-border-tab-hover': 'var(--color-border-control)',
          '--color-border-tab-selected': 'var(--color-text-link)',
        } as CSSProperties,
      },
    },
  },
  play: async ({ canvas, canvasElement }) => {
    const line = underline(canvas.getByRole('tab', { name: 'Overview' }))
    await expect(line.height).toBe('3px')
    await expect(line.color).toBe(resolve(canvasElement, '--color-text-link'))
  },
}

export const CustomizedWrapper: Story = {
  args: {
    parts: {
      root: { defaultValue: 'settings', activationMode: 'manual' },
      content: { style: { minHeight: 100 } },
    },
  },
}

/** Icon-only tabs are square; the label stays as the accessible name and tooltip. */
export const IconOnly: Story = {
  args: { items: iconItems.map((item) => ({ ...item, iconOnly: true })) },
  play: async ({ canvas }) => {
    const tab = canvas.getByRole('tab', { name: 'Settings' })
    const { width, height } = tab.getBoundingClientRect()
    await expect(width).toBeCloseTo(height, 0)
    await expect(tab).toHaveAttribute('title', 'Settings')
  },
}

/**
 * Closable tabs, composed from parts. A tab cannot contain a button, so each close button is
 * an inline Button (variant="inline") laid over the end padding of its trigger, outside the
 * tab. It is a pointer target hidden from assistive technology; Delete on the focused tab does
 * the same and is announced through aria-keyshortcuts. The tabs keep their height.
 */
export const ClosableTabs: Story = {
  render: function ClosableTabs() {
    const [open, setOpen] = useState(['readme', 'index', 'styles'])
    const [value, setValue] = useState<string | null>('readme')
    const files: Record<string, string> = {
      readme: 'README.md',
      index: 'index.tsx',
      styles: 'styles.css',
    }
    const close = (file: string) => {
      const rest = open.filter((entry) => entry !== file)
      setOpen(rest)
      if (value === file) setValue(rest[0] ?? null)
    }
    return (
      <Tabs.Root value={value} onValueChange={(details) => setValue(details.value)}>
        <Tabs.List aria-label="Open files">
          {open.map((file) => (
            <span key={file} style={{ position: 'relative', display: 'inline-flex' }}>
              <Tabs.Trigger
                data-combo="block"
                value={file}
                aria-keyshortcuts="Delete"
                onKeyDown={(event) => event.key === 'Delete' && close(file)}
                style={{
                  paddingInlineEnd:
                    'calc(var(--space-row-inline) + var(--size-icon) + var(--space-content-gap))',
                }}
              >
                <span data-combo="mid">
                  <span>{files[file]}</span>
                </span>
              </Tabs.Trigger>
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  insetBlock: 0,
                  insetInlineEnd: 'var(--space-row-inline)',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <Button.Root
                  variant="inline"
                  backdrop
                  data-icon-only=""
                  tabIndex={-1}
                  title={`Close ${files[file]} (Delete)`}
                  onClick={() => close(file)}
                >
                  <span data-slot="icon" aria-hidden="true">
                    {icons.close}
                  </span>
                </Button.Root>
              </span>
            </span>
          ))}
        </Tabs.List>
        {open.map((file) => (
          <Tabs.Content key={file} value={file}>
            Contents of {files[file]}
          </Tabs.Content>
        ))}
      </Tabs.Root>
    )
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const tab = canvas.getByRole('tab', { name: 'index.tsx' })
    const rowMin =
      parseFloat(getComputedStyle(tab).getPropertyValue('--size-row-min')) *
      parseFloat(getComputedStyle(document.documentElement).fontSize)
    await expect(tab.getBoundingClientRect().height).toBeCloseTo(rowMin, 0)
    const closeButtons = canvasElement.querySelectorAll<HTMLButtonElement>('.spark-button-inline')
    await expect(closeButtons).toHaveLength(3)
    await userEvent.click(closeButtons[1])
    await expect(canvas.queryByRole('tab', { name: 'index.tsx' })).toBeNull()
    const readme = canvas.getByRole('tab', { name: 'README.md' })
    readme.focus()
    await userEvent.keyboard('{Delete}')
    await expect(canvas.queryByRole('tab', { name: 'README.md' })).toBeNull()
    await expect(canvas.getByRole('tab', { name: 'styles.css' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
