import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { TagsInput } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/TagsInput',
  component: TagsInput,
  args: {
    label: 'Topics',
    deleteIcon: icons.close,
    parts: { root: { defaultValue: ['design', 'react'] } },
  },
  decorators: [(Story) => <div style={{ inlineSize: '22rem' }}>{Story()}</div>],
} satisfies Meta<typeof TagsInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText('Add tag'), 'svelte{Enter}')
    await expect(canvas.getByText('svelte')).toBeVisible()
  },
}
export const Empty: Story = { args: { parts: { root: {} } } }
export const MaxTags: Story = {
  args: { parts: { root: { defaultValue: ['one', 'two', 'three'], max: 3 } } },
}
export const Invalid: Story = {
  args: { parts: { root: { defaultValue: ['design'], invalid: true } } },
}
export const Disabled: Story = {
  args: { parts: { root: { defaultValue: ['design'], disabled: true } } },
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
          <TagsInput {...args} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    const controls = canvasElement.querySelectorAll<HTMLElement>(
      "[data-scope='tags-input'][data-part='control']",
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
