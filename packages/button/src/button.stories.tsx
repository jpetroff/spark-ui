import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Button } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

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
      const { width, height } = button.getBoundingClientRect()
      await expect(width).toBeCloseTo(height, 0)
    }
  },
}

/** Leading and trailing icons: the content is a ListItem, like Menu and Select rows. */
export const WithStartAndEndIcons: Story = {
  render: () => (
    <Button icon={icons.folder} endIcon={icons.caret} parts={{ button: { variant: 'outline' } }}>
      Projects
    </Button>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Projects' })
    await expect(button.querySelectorAll('.spark-list-item [data-slot="icon"]')).toHaveLength(2)
    // The ListItem block padding makes the button exactly one row tall, border included.
    const rowMin = getComputedStyle(button).getPropertyValue('--size-row-min')
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    await expect(button.getBoundingClientRect().height).toBeCloseTo(parseFloat(rowMin) * rem, 0)
  },
}

export const DisabledWithIcon: Story = {
  render: () => (
    <Button icon={plus} parts={{ button: { disabled: true } }}>
      Add item
    </Button>
  ),
}

const densities = ['sm', 'md', 'lg'] as const
const remOf = (element: Element, token: string) =>
  parseFloat(getComputedStyle(element).getPropertyValue(token)) *
  parseFloat(getComputedStyle(document.documentElement).fontSize)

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
        <span key={density} data-spark-density={density}>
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
 * backdrop paints a plate on hover and press. It reaches --button-inline-inset (one space unit
 * by default) past the button without taking layout space, so the host's layout is unchanged.
 */
export const InlineBackdrop: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Button.Root variant="inline" backdrop data-icon-only="" aria-label="Copy">
        <span data-slot="icon" aria-hidden="true">
          {icons.copy}
        </span>
      </Button.Root>
      <Button.Root
        variant="inline"
        backdrop
        data-icon-only=""
        aria-label="Copy (disabled)"
        disabled
      >
        <span data-slot="icon" aria-hidden="true">
          {icons.copy}
        </span>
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
      await expect(button.className).not.toMatch(/spark-button-(sm|md|lg|icon)\b/)
      const { width, height } = button.getBoundingClientRect()
      await expect(width).toBe(first.width)
      await expect(height).toBe(first.height)
    }
  },
}

/**
 * Inside a control the inline button does not change its height: a clearable Field with a
 * value is exactly --size-row-min tall at every density, like the empty one beside it.
 */
export const InlineInsideControls: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, maxInlineSize: '24rem' }}>
      {densities.map((density) => (
        <div
          key={density}
          data-spark-density={density}
          data-testid={density}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}
        >
          <Field
            label={`Filled (${density})`}
            clearable
            parts={{ input: { defaultValue: 'Spark' } }}
          />
          <Field label={`Empty (${density})`} clearable />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas, canvasElement }) => {
    for (const density of densities) {
      const row = canvas.getByTestId(density)
      const [filled, empty] = row.querySelectorAll('.spark-field-control')
      await expect(filled.querySelector('.spark-button-inline')).not.toBeNull()
      await expect(empty.querySelector('.spark-button-inline')).toBeNull()
      const rowMin = remOf(filled, '--size-row-min')
      await expect(filled.getBoundingClientRect().height).toBeCloseTo(rowMin, 0)
      await expect(empty.getBoundingClientRect().height).toBeCloseTo(rowMin, 0)
    }
    await expect(canvasElement.querySelectorAll('.spark-button-inline')).toHaveLength(3)
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
