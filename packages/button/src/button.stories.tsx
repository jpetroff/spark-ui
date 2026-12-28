import type { CSSProperties } from 'react'
import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, waitFor } from 'storybook/test'
import { Button } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'
import { Input } from '@spark/input/react.tsx'

const meta = {
  title: 'Components/Button',
  component: Button.Root,
  args: { children: 'Button' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'outline', 'ghost', 'inline'],
    },
    size: { control: 'select', options: ['default', 'sm', 'lg', 'icon'] },
  },
} satisfies Meta<typeof Button.Root>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Outline: Story = { args: { variant: 'outline' } }
export const Ghost: Story = { args: { variant: 'ghost' } }
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = { args: { disabled: true } }
export const Icon: Story = { args: { size: 'icon', children: '+', 'aria-label': 'Add item' } }

export const CustomizedWrapper: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Editable assembled component from the public component index. The parts prop forwards typed props to each nested primitive; change the source to add or remove parts.',
      },
    },
  },
  render: () => (
    <Button parts={{ button: { variant: 'outline', size: 'lg' } }}>Save changes</Button>
  ),
}

const plus = icons.plus
const arrow = icons.arrow
const trash = icons.trash
const densities = ['sm', 'default', 'lg'] as const
const remOf = (element: Element, token: string) =>
  parseFloat(getComputedStyle(element).getPropertyValue(token)) *
  parseFloat(getComputedStyle(document.documentElement).fontSize)

/** A leading icon renders in the shared icon slot, before the label. */
export const WithIcon: Story = {
  render: () => <Button icon={plus}>Add item</Button>,
}

/** A trailing icon renders after the label. */
export const WithEndIcon: Story = {
  render: () => (
    <Button endIcon={arrow} parts={{ button: { variant: 'outline' } }}>
      Continue
    </Button>
  ),
}

/** Without a label the button is square at every size; aria-label names it. */
export const IconOnly: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      {(['default', 'secondary', 'outline', 'ghost'] as const).map((variant) =>
        (['sm', 'default', 'lg'] as const).map((size) => (
          <Button
            key={`${variant}-${size}`}
            icon={trash}
            parts={{ button: { variant, size, 'aria-label': `Delete (${variant}, ${size})` } }}
          />
        )),
      )}
    </div>
  ),
  play: async ({ canvas }) => {
    const buttons = canvas.getAllByRole('button', { name: /^Delete/ })
    await expect(buttons).toHaveLength(12)
    for (const button of buttons) {
      // The size's density keyword plus square; data-icon-only stays for the inline variant.
      await expect(button.getAttribute('data-combo')).toMatch(/^block( sm| lg)? square$/)
      await expect(button).not.toHaveAttribute('data-icon-only')
      const { width, height } = button.getBoundingClientRect()
      await expect(width).toBeCloseTo(height, 0)
    }
  },
}

/**
 * Leading and trailing icons render in Button.Icon, directly inside the native button, which is
 * the combo block: the icons are its leading and trailing slots and the label its mid column.
 */
export const WithStartAndEndIcons: Story = {
  render: () => (
    <Button icon={icons.folder} endIcon={icons.caret} parts={{ button: { variant: 'outline' } }}>
      Projects
    </Button>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Projects' })
    await expect(button).toHaveAttribute('data-combo', 'block')
    const slots = button.querySelectorAll(':scope > .spark-button-icon-slot')
    await expect(slots).toHaveLength(2)
    await expect(slots[0]).toHaveAttribute('data-combo', 'leading')
    await expect(slots[1]).toHaveAttribute('data-combo', 'trailing')
    await expect(button.querySelector(':scope > .spark-button-label')).toHaveAttribute(
      'data-combo',
      'mid oneline',
    )
    await expect(button.querySelector('.spark-list-item')).toBeNull()
    // The button's own block padding makes it exactly one row tall, border included.
    const rowMin = getComputedStyle(button).getPropertyValue('--size-row-min')
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    await expect(button.getBoundingClientRect().height).toBeCloseTo(parseFloat(rowMin) * rem, 0)
  },
}

/** A shortcut chip after the label; it sits in the label line and never grows the button. */
export const WithShortcut: Story = {
  render: () => (
    <Button icon={icons.file} shortcut="⌘E" parts={{ button: { variant: 'outline' } }}>
      Export
    </Button>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: /Export/ })
    await expect(button.querySelector(':scope > kbd.spark-button-shortcut')).not.toBeNull()
    await expect(button.getBoundingClientRect().height).toBeCloseTo(
      remOf(button, '--size-row-min'),
      0,
    )
  },
}

/** Inline markup stays in the label's line, so part of a label can be emphasized. */
export const WithInlineMarkup: Story = {
  render: () => (
    <Button endIcon={icons.arrow} parts={{ button: { variant: 'outline' } }}>
      Continue to <strong>checkout</strong>
    </Button>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Continue to checkout' })
    await expect(getComputedStyle(canvas.getByText('checkout')).display).toBe('inline')
    await expect(button.getBoundingClientRect().height).toBeCloseTo(
      remOf(button, '--size-row-min'),
      0,
    )
  },
}

/**
 * Button.Root composed by hand from Button.Icon, Button.Label and Button.Shortcut renders the
 * same markup as the assembled Button, so both are the same size at every density.
 */
export const Parts: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {densities.map((size) => (
        <div key={size} data-testid={size} style={{ display: 'flex', gap: 12 }}>
          <Button.Root variant="outline" size={size}>
            <Button.Icon>{icons.file}</Button.Icon>
            <Button.Label>Export</Button.Label>
            <Button.Shortcut>⌘E</Button.Shortcut>
          </Button.Root>
          <Button icon={icons.file} shortcut="⌘E" parts={{ button: { variant: 'outline', size } }}>
            Export
          </Button>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of densities) {
      const [composed, assembled] = canvas.getByTestId(size).querySelectorAll('button')
      await expect(composed.innerHTML).toBe(assembled.innerHTML)
      const a = composed.getBoundingClientRect()
      const b = assembled.getBoundingClientRect()
      await expect(a.width).toBe(b.width)
      await expect(a.height).toBe(b.height)
      await expect(a.height).toBeCloseTo(remOf(composed, '--size-row-min'), 0)
    }
  },
}

/**
 * The root is a data-combo block, so the combo variables tune its box: set --s-combo--gap,
 * --s-combo--padding-inline or --s-combo--padding-block on the button or any ancestor. Unset,
 * they follow the density tokens. A wider button keeps its content centered.
 */
export const CustomSpacing: Story = {
  render: () => (
    <div
      style={
        {
          display: 'flex',
          gap: 12,
          '--s-combo--gap': '1rem',
          '--s-combo--padding-inline': '2rem',
        } as CSSProperties
      }
    >
      <Button icon={icons.plus} parts={{ button: { style: { inlineSize: '16rem' } } }}>
        Add item
      </Button>
      <Button icon={icons.plus}>Add item</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    const [wide, fit] = canvas.getAllByRole('button', { name: 'Add item' })
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    for (const button of [wide, fit]) {
      const style = getComputedStyle(button)
      await expect(parseFloat(style.columnGap)).toBeCloseTo(rem, 0)
      await expect(parseFloat(style.paddingInlineStart)).toBeCloseTo(2 * rem, 0)
      await expect(style.justifyContent).toBe('center')
    }
    // Content fits exactly: the icon starts right after the padding and the border.
    const style = getComputedStyle(fit)
    const icon = fit.querySelector('.spark-button-icon-slot')!.getBoundingClientRect()
    await expect(icon.left - fit.getBoundingClientRect().left).toBeCloseTo(
      2 * rem + parseFloat(style.borderLeftWidth),
      0,
    )
  },
}

export const DisabledWithIcon: Story = {
  render: () => (
    <Button icon={plus} parts={{ button: { disabled: true } }}>
      Add item
    </Button>
  ),
}

/**
 * variant="inline" fits inside running text and other components. It has no fill, padding or
 * border; hover and press change only the text or icon color. With a label it reads as a
 * pseudolink and inherits the surrounding font.
 */
export const Inline: Story = {
  render: () => (
    <p style={{ maxInlineSize: '32rem', margin: 0, lineHeight: 1.5 }}>
      Your trial ends in 3 days.{' '}
      <Button parts={{ button: { variant: 'inline' } }}>Upgrade now</Button> or{' '}
      <Button icon={icons.arrow} parts={{ button: { variant: 'inline' } }}>
        compare plans
      </Button>
      . Short labels stay at least square:{' '}
      <Button parts={{ button: { variant: 'inline', 'aria-label': 'Add' } }}>+</Button>
    </p>
  ),
  play: async ({ canvas, canvasElement }) => {
    const paragraph = canvasElement.querySelector('p')!
    const lineHeight = parseFloat(getComputedStyle(paragraph).lineHeight)
    for (const button of canvas.getAllByRole('button')) {
      const { width, height } = button.getBoundingClientRect()
      // One text line tall, so the paragraph's line boxes do not grow.
      await expect(height).toBeLessThanOrEqual(lineHeight + 0.5)
      await expect(width).toBeGreaterThanOrEqual(height - 0.5)
      await expect(getComputedStyle(button).backgroundColor).toBe('rgba(0, 0, 0, 0)')
    }
  },
}

/** An icon-only inline button is a square of the host's --size-icon at every density. */
export const InlineIconOnly: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      {densities.map((density) => (
        <span key={density} data-density={density}>
          <Button
            icon={trash}
            parts={{ button: { variant: 'inline', 'aria-label': `Delete (${density})` } }}
          />
        </span>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const density of densities) {
      const button = canvas.getByRole('button', { name: `Delete (${density})` })
      const { width, height } = button.getBoundingClientRect()
      await expect(width).toBeCloseTo(height, 0)
      await expect(height).toBeCloseTo(remOf(button, '--size-icon'), 0)
    }
  },
}

/**
 * backdrop paints a plate on hover and press. It reaches --s-button--inline-inset (one space unit
 * by default) past the button without taking layout space, so the host's layout is unchanged.
 */
export const InlineBackdrop: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Button.Root variant="inline" backdrop data-icon-only="" aria-label="Copy">
        <Button.Icon>{icons.copy}</Button.Icon>
      </Button.Root>
      <Button.Root
        variant="inline"
        backdrop
        data-icon-only=""
        aria-label="Copy (disabled)"
        disabled
      >
        <Button.Icon>{icons.copy}</Button.Icon>
      </Button.Root>
      <Button icon={icons.reset} parts={{ button: { variant: 'inline', backdrop: true } }}>
        Reset
      </Button>
    </div>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Copy' })
    await expect(button).toHaveAttribute('data-backdrop')
    // The plate is absolutely positioned one inset past the button, so it takes no layout space
    // while the button itself stays a --size-icon square.
    const plate = getComputedStyle(button, '::before')
    const inset = remOf(button, '--space-unit')
    await expect(plate.position).toBe('absolute')
    await expect(parseFloat(plate.top)).toBeCloseTo(-inset, 0)
    await expect(parseFloat(plate.left)).toBeCloseTo(-inset, 0)
    const { width, height } = button.getBoundingClientRect()
    await expect(width).toBeCloseTo(remOf(button, '--size-icon'), 0)
    await expect(height).toBeCloseTo(width, 0)
  },
}

/** The inline variant ignores size: sm, default, lg and icon all render the same box. */
export const InlineIgnoresSize: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      {(['sm', 'default', 'lg', 'icon'] as const).map((size) => (
        <Button
          key={size}
          icon={trash}
          parts={{ button: { variant: 'inline', size, 'aria-label': `Delete (${size})` } }}
        />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const buttons = canvas.getAllByRole('button', { name: /^Delete/ })
    const first = buttons[0].getBoundingClientRect()
    for (const button of buttons) {
      await expect(button).not.toHaveAttribute('data-combo')
      const { width, height } = button.getBoundingClientRect()
      await expect(width).toBe(first.width)
      await expect(height).toBe(first.height)
    }
  },
}

/**
 * Inside a control the inline button does not change its height: a clearable Input with a
 * value is exactly --size-row-min tall at every density, like the empty one beside it.
 */
export const InlineInsideControls: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, maxInlineSize: '24rem' }}>
      {densities.map((density) => (
        <div
          key={density}
          data-density={density}
          data-testid={density}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}
        >
          <Field label={`Filled (${density})`}>
            <Input defaultValue="Spark" clearable />
          </Field>
          <Field label={`Empty (${density})`}>
            <Input clearable />
          </Field>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas, canvasElement }) => {
    for (const density of densities) {
      const row = canvas.getByTestId(density)
      const [filled, empty] = row.querySelectorAll('.spark-input-control')
      await expect(filled.querySelector('.spark-button-inline')).not.toBeNull()
      await expect(empty.querySelector('.spark-button-inline')).toBeNull()
      const rowMin = remOf(filled, '--size-row-min')
      await expect(filled.getBoundingClientRect().height).toBeCloseTo(rowMin, 0)
      await expect(empty.getBoundingClientRect().height).toBeCloseTo(rowMin, 0)
    }
    await expect(canvasElement.querySelectorAll('.spark-button-inline')).toHaveLength(3)
  },
}

/**
 * loading marks the action as running: the button keeps its look and focus, shows a wait cursor
 * and sets aria-busy, and clicks do nothing until it ends. The assembled Button sweeps a band
 * through the label by default (shimmer="text").
 */
export const Loading: Story = {
  render: () => {
    const onClick = fn()
    return (
      <Button loading onClick={onClick}>
        Saving changes
      </Button>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Saving changes' })
    await expect(button).toHaveAttribute('aria-busy', 'true')
    await expect(button).toBeEnabled()
    await expect(getComputedStyle(button).cursor).toBe('wait')
    await expect(button.querySelector('.spark-shimmer-text')).not.toBeNull()
    await userEvent.click(button)
    await expect(button).toHaveFocus()
  },
}

/** A click on a loading button never reaches its handler, so the action cannot run twice. */
export const LoadingIgnoresClicks: Story = {
  args: { onClick: fn(), loading: true, children: 'Submit' },
  render: (args) => <Button.Root {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

/**
 * Each shimmer on every variant. text sweeps the label from its own color, background sweeps a
 * band of that color across the fill, and both run them in step: they share one keyframe,
 * duration and easing (loading.css), so the two bands cross at the same moment. An icon-only
 * button has no label, so text falls back to the fill.
 */
export const ShimmerVariants: Story = {
  render: () => {
    const shimmers = ['text', 'background', 'both', 'none'] as const
    const caption: CSSProperties = { color: 'var(--color-text-secondary)' }
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'auto repeat(4, max-content)',
          gap: 12,
          alignItems: 'center',
        }}
      >
        <span />
        {shimmers.map((shimmer) => (
          <span key={shimmer} style={caption}>
            {shimmer}
          </span>
        ))}
        {(['default', 'secondary', 'outline', 'ghost'] as const).map((variant) => [
          <span key={variant} style={caption}>
            {variant}
          </span>,
          ...shimmers.map((shimmer) => (
            <Button
              key={`${variant}-${shimmer}`}
              variant={variant}
              loading
              shimmer={shimmer}
              icon={icons.send}
            >
              Publishing
            </Button>
          )),
        ])}
        <span style={caption}>icon only</span>
        {shimmers.map((shimmer) => (
          <Button
            key={`icon-${shimmer}`}
            variant="secondary"
            loading
            shimmer={shimmer}
            icon={icons.reset}
            parts={{ button: { 'aria-label': `Refresh, ${shimmer}` } }}
          />
        ))}
      </div>
    )
  },
  play: async ({ canvas }) => {
    // Text and background shimmers of one button run on the same beat. With reduced motion
    // the text dims and the fill glows (different keyframes), still on that beat.
    const both = canvas.getAllByRole('button', { name: 'Publishing' })[2]
    const label = both.querySelector('.spark-shimmer-text')!
    const text = getComputedStyle(label)
    const fill = getComputedStyle(both, '::after')
    await expect(both).toHaveClass('spark-shimmer-bg')
    await expect(text.animationName).toMatch(/^spark-shimmer/)
    await expect(fill.animationName).toMatch(/^spark-shimmer/)
    await expect(text.animationDuration).toBe(fill.animationDuration)
    await expect(text.animationDelay).toBe(fill.animationDelay)
    await expect(text.animationTimingFunction).toBe(fill.animationTimingFunction)
  },
}

/**
 * The usual flow: loading while a request runs, then the button returns to rest. The second
 * click during the request is ignored.
 */
export const LoadingWhileSaving: Story = {
  render: function LoadingWhileSaving() {
    const [saving, setSaving] = useState(false)
    const [saved, setSaved] = useState(0)
    function save() {
      setSaving(true)
      setTimeout(() => {
        setSaving(false)
        setSaved((count) => count + 1)
      }, 1600)
    }
    return (
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {/* The label stays put so the button keeps its width; the status says what's happening. */}
        <Button loading={saving} shimmer="both" onClick={save}>
          Save
        </Button>
        <span role="status" style={{ color: 'var(--color-text-secondary)' }}>
          {saving ? 'Saving…' : saved ? `Saved ${saved}×` : 'Not saved yet'}
        </span>
      </div>
    )
  },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Save' })
    await userEvent.click(button)
    await expect(button).toHaveAttribute('aria-busy', 'true')
    await expect(canvas.getByRole('status')).toHaveTextContent('Saving…')
    await userEvent.click(button)
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('Saved 1×'), {
      timeout: 4000,
    })
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
