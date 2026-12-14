import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Clipboard } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Clipboard',
  component: Clipboard,
  args: {
    label: 'Invite link',
    parts: { root: { defaultValue: 'https://spark-ui.dev/invite/7f3k2' } },
    icon: icons.copy,
    copiedIcon: icons.check,
  },
  decorators: [(Story) => <div style={{ inlineSize: '22rem' }}>{Story()}</div>],
} satisfies Meta<typeof Clipboard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const CustomLabels: Story = {
  args: { label: 'API key', copyLabel: 'Copy API key', copiedLabel: 'API key copied' },
}

/**
 * The built-in buttons are inline Buttons (variant="inline"): one icon tall at every density,
 * so the control stays exactly --size-row-min tall.
 */
export const InlineButtonDensities: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 16 }}>
      {(['sm', 'md', 'lg'] as const).map((density) => (
        <div key={density} data-spark-density={density}>
          <Clipboard {...args} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    const controls = canvasElement.querySelectorAll<HTMLElement>(
      "[data-scope='clipboard'][data-part='control']",
    )
    await expect(controls).toHaveLength(3)
    for (const control of controls) {
      const style = getComputedStyle(control)
      const rowMin = parseFloat(style.getPropertyValue('--size-row-min')) * rem
      const icon = parseFloat(style.getPropertyValue('--size-icon')) * rem
      await expect(control.getBoundingClientRect().height).toBeCloseTo(rowMin, 0)
      const buttons = control.querySelectorAll<HTMLElement>('.spark-button-inline:not([hidden])')
      await expect(buttons.length).toBeGreaterThan(0)
      for (const button of buttons) {
        const { width, height } = button.getBoundingClientRect()
        await expect(height).toBeCloseTo(icon, 0)
        await expect(width).toBeCloseTo(icon, 0)
      }
    }
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
