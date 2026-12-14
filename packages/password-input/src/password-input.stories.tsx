import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { PasswordInput } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

/** The control sits in a Field, which labels it. `label` is the story's Field label. */
type StoryArgs = ComponentProps<typeof PasswordInput> & { label: string }

const meta = {
  title: 'Components/PasswordInput',
  component: PasswordInput,
  render: ({ label, ...args }) => (
    <Field label={label}>
      <PasswordInput {...args} />
    </Field>
  ),
  args: {
    label: 'Password',
    parts: {
      input: { name: 'password', autoComplete: 'current-password', placeholder: 'Enter password' },
    },
  },
  decorators: [(Story) => <div style={{ inlineSize: '18rem' }}>{Story()}</div>],
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Password')
    await userEvent.type(input, 'hunter2')
    await expect(input).toHaveAttribute('type', 'password')
    await userEvent.click(canvas.getByRole('button', { name: 'Show password' }))
    await expect(input).toHaveAttribute('type', 'text')
  },
}
export const Visible: Story = {
  args: { parts: { root: { defaultVisible: true }, input: { defaultValue: 'correct horse' } } },
}
export const Invalid: Story = { args: { parts: { root: { invalid: true } } } }
export const Disabled: Story = { args: { parts: { root: { disabled: true } } } }

/**
 * The built-in buttons are inline Buttons (variant="inline"): one icon tall at every density,
 * so the control stays exactly --size-row-min tall.
 */
export const InlineButtonDensities: Story = {
  render: ({ label, ...args }) => (
    <div style={{ display: 'grid', gap: 16 }}>
      {(['sm', 'default', 'lg'] as const).map((density) => (
        <div key={density} data-density={density}>
          <Field label={label}>
            <PasswordInput {...args} />
          </Field>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    const controls = canvasElement.querySelectorAll<HTMLElement>(
      "[data-scope='password-input'][data-part='control']",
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
